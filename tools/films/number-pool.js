const TAGN=['NUMBERS AS A RESOURCE',TEAL];
function npBox(px,py,w,h,label,col,a=1,o={}){rr(px,py,w,h,12,{fill:'rgba(8,16,30,.95)',stroke:col,lw:o.lw||3,a,glow:o.glow?col:null,dash:o.dash});if(label)txt(label,px+w/2,py+h/2-(o.sub?11:0),o.size||19,o.tc||INK,{w:900,a});if(o.sub)txt(o.sub,px+w/2,py+h/2+16,o.ss||14,o.sc||DIM,{w:700,a})}
function npNote(a=1){txt('数や形は説明用のイメージ',1244,700,14,DIM,{al:'right',w:700,a})}
function npCell(px,py,col,a=1,o={}){rr(px,py,26,20,4,{fill:o.fill||col,stroke:col,lw:1.5,a:a*(o.fa??.7),dash:o.dash})}

scene(6,'',TAGN,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);
  const L=['IMSI','MSISDN','ICCID','IMEI','EID','IP'],C=[GOLD,TEAL,BLUE,GREEN,GOLD,TEAL];
  L.forEach((s,i)=>{const b=seg(u,1+i*.25,1.6+i*.25);npBox(150+i*170,400,140,56,s,C[i],b,{size:19})});
  title('番号と識別子の資源管理','採番・再利用・経路',a,{y:190,size:76})},'deep');
cap(1,5.6,'番号や識別子は、限りのある資源だ。採番、返却、寝かせ、再利用、経路を、どう管理するかの話だ。');ev(.6,'ding');

scene(14,'識別子ごとに、3 つを分けて考える',TAGN,(u,d,t)=>{bgPlant(t);
  const I=[['IMSI',['国の番号 ＋ 事業者の番号','＋ 加入者の番号'],GOLD],['MSISDN',['電話番号',''],TEAL],['ICCID',['SIM カードの番号',''],BLUE],['IMEI',['端末の番号',''],GREEN],['EID',['eSIM のチップの番号',''],GOLD],['IP アドレス',['出口ごとの在庫',''],TEAL]];
  I.forEach((c,i)=>{const a=out(seg(u,.3+i*.35,.9+i*.35)),px=60+(i%3)*400,py=110+Math.floor(i/3)*120;card(px,py,370,100,c[2],a,0);txt(c[0],px+185,py+32,26,c[2],{w:900,a});txt(c[1][0],px+185,py+66,16,INK,{w:700,a});if(c[1][1])txt(c[1][1],px+185,py+86,16,INK,{w:700,a})});
  const Q=[['だれが発番するか','別の部門',GOLD],['だれが枯渇を心配するか','在庫の担当',TEAL],['何の経路を決めるか','網の担当',BLUE]];
  txt('種類ごとに、この 3 点を分ける',640,370,19,DIM,{w:900,a:seg(u,4.2,4.8)});
  Q.forEach((q,i)=>{const a=out(seg(u,5+i*1.4,5.7+i*1.4)),px=60+i*400;card(px,400,370,110,q[2],a,0);txt(q[0],px+185,435,22,q[2],{w:900,a});txt('→ '+q[1],px+185,481,26,INK,{w:900,a:seg(u,5.8+i*1.4,6.4+i*1.4)})});
  pill('発番・枯渇・経路を分けると、担当部門とつなぎ目が見える',640,590,GOLD,{a:seg(u,10.6,11.2),size:20})},'warm');
cap(.5,4.6,'識別子は種類が多い。IMSI、電話番号、ICCID、IMEI、EID、IPアドレス。発番する者も、それぞれ違う。');
cap(4.9,12.5,'だれが発番し、だれが枯渇を心配し、何の経路を決めるか。普通は、別の部門、在庫の担当、網の担当に分かれる。');for(let i=0;i<6;i++)ev(.3+i*.35,'blip');for(let i=0;i<3;i++)ev(5+i*1.4,'tick');

scene(13,'IMSI と電話番号は、一対一とはかぎらない',TAGN,(u,d,t)=>{bgPlant(t);
  const R=[['音声のある回線','電話番号',GREEN,0],['電話番号を持たない回線','電話番号なし',DIM,1],['機器向けの番号帯を使う回線','機器向けの番号帯',TEAL,1]];
  const phase2=u>=8.6;
  pill(phase2?'電話番号は、任意の項目にする':'システムの前提：1 回線に 1 つの電話番号',640,108,phase2?GREEN:RED,{a:seg(u,.3,.9),size:21});
  R.forEach((r,i)=>{const y=170+i*130,a=out(seg(u,.5+i*.8,1.2+i*.8));
    txt(r[0],50,y+20,18,INK,{al:'left',w:900,a});
    npBox(50,y+40,150,56,'IMSI',GOLD,a,{size:21});
    line(204,y+68,400,y+68,r[3]?DIM:GREEN,3,{a:a*(r[3]?.5:1),dash:r[3]?[3,8]:null});
    npBox(400,y+40,260,56,r[1],r[2],a,{size:r[3]?18:21,dash:r[1]==='電話番号なし'?[6,6]:null});
    arrow(664,y+68,860,y+68,DIM,{a,lw:3,h:10});
    const okc=i===0?u>3:phase2,bad=i>0&&u>4+i*.6&&!phase2;
    npBox(864,y+40,170,56,'登録',bad?RED:(okc?GREEN:BLUE),a,{size:21,glow:bad||okc});
    if(bad){txt('✕',1100,y+68,34,RED,{w:900,a:seg(u,4+i*.6,4.5+i*.6)});txt('止まる',1170,y+68,20,RED,{w:900,a:seg(u,4.4+i*.6,5+i*.6)})}
    if(okc)check(1100,y+68,32,GREEN,seg(u,i?8.8+i*.4:3,i?9.4+i*.4:3.5))});
  pill('データ専用や IoT の回線を入れた時点で、1 対 1 の設計は崩れる',640,590,RED,{a:seg(u,6.4,7)*(1-seg(u,8.4,8.8)),size:19});
  pill('電話番号がなくても、開通できる',640,590,GREEN,{a:seg(u,10.6,11.2),size:20})},'tense');
cap(.5,6.4,'音声のある回線は、IMSIと電話番号が対に見える。だが、電話番号を持たない回線も、機器向けの番号帯の回線もある。');
cap(6.7,12.5,'1回線に1つの電話番号を前提にすると、登録で止まる。電話番号は、任意の項目として扱う。');ev(3,'ok');ev(4.6,'no');ev(5.2,'no');ev(9,'ok');ev(9.4,'ok');

scene(14,'在庫は、いまの数ではなく見通しで',TAGN,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.3,1));txt('番号のブロック',320,118,20,GOLD,{w:900,a:a0});
  for(let r=0;r<3;r++)for(let c=0;c<10;c++){const idx=r*10+c,rest=idx>=24&&idx<30,a=seg(u,.6+idx*.02,1+idx*.02);npCell(60+c*32,140+r*28,rest?DIM:GOLD,a,{dash:rest?[3,3]:null,fill:rest?'rgba(147,160,181,.25)':null,fa:rest?1:.7})}
  txt('国からの割り当てを受けて、ブロックで管理',320,238,15,DIM,{w:700,a:seg(u,1.4,2)});
  const b0=seg(u,2,2.6);txt('機器向けの番号帯 ＝ 通常の番号と分けて持つ',320,292,17,TEAL,{w:900,a:b0});
  for(let r=0;r<2;r++)for(let c=0;c<10;c++)npCell(60+c*32,314+r*28,TEAL,seg(u,2.2+(r*10+c)*.02,2.6+(r*10+c)*.02));
  const c0=seg(u,3.4,4);rr(60+4*32,140+2*28-1,32*6-4,22,5,{stroke:DIM,lw:2,a:c0,dash:[4,4]});pill('寝かせ期間の番号は、在庫に数えない',320,430,GREEN,{a:c0,size:17});
  // 右：在庫の見通し
  const X0=700,Y0=500,Wd=500,Hd=300,xx=f=>X0+Wd*f,yy=s=>Y0-Hd*s;
  const ax=seg(u,4.2,4.8);axes(X0,Y0,Wd,Hd,'','在庫',ax);txt('時間 →',X0+Wd,Y0+18,15,DIM,{al:'right',w:700,a:ax});
  const lim=seg(u,4.8,5.4);line(X0,yy(.12),X0+Wd,yy(.12),RED,2,{dash:[8,6],a:lim});txt('枯渇',X0+8,yy(.12)-14,15,RED,{al:'left',w:900,a:lim});
  const st=f=>f<.5?.88-.5*f:.14-.14*(f-.5)/.5-.0;
  const p=seg(u,5.4,8.2);if(p>0){x.save();x.beginPath();x.rect(X0-4,0,Wd*p+8,H);x.clip();curve(px=>{const f=(px-X0)/Wd;return f<.5?yy(.88-.5*f):yy(.2-.3*(f-.5))},X0,X0+Wd*.5-.01,GOLD,1,4,40);curve(px=>{const f=(px-X0)/Wd;return yy(.2-.3*(f-.5))},X0+Wd*.5,X0+Wd,GOLD,1,4,40);line(xx(.5),yy(.63),xx(.5),yy(.2),GOLD,4);x.restore()}
  const e=seg(u,6.6,7.2);txt('大口の契約が、ある日いっぺんに',xx(.5),yy(.95)+4,16,GOLD,{w:900,a:e});arrow(xx(.5),yy(.95)+16,xx(.5),yy(.7),GOLD,{a:e,lw:2.5,h:9});
  const br=(f0,f1,yv,col,lab,a)=>{line(xx(f0),yv,xx(f1),yv,col,4,{a});line(xx(f0),yv-8,xx(f0),yv+8,col,3,{a});line(xx(f1),yv-8,xx(f1),yv+8,col,3,{a});txt(lab,(xx(f0)+xx(f1))/2,yv+22,15,col,{w:900,a})};
  br(.5,.85,556,RED,'国の割り当てを待つ間に、枯渇',seg(u,8.4,9));
  br(.1,.44,598,GREEN,'早めに動けば、間に合う',seg(u,10.4,11));
  pill('いまの数ではなく、先の見通しで管理する',640,656,GOLD,{a:seg(u,12,12.6),size:19});npNote(1)},'cool');
cap(.5,5.4,'電話番号は、ブロックで管理する。機器向けの番号帯は別に持つ。寝かせ期間の番号は、在庫に数えない。');
cap(5.7,13.5,'在庫は見通しで見る。IoTの大口の契約は、ある日いっぺんに数が動く。割り当てを待つ間に枯渇しないよう、早めに動く。');ev(3.4,'tick');ev(6.6,'alarm');ev(8.4,'no');ev(10.4,'ok');

scene(13,'番号だけでは、事業者が決まらない',TAGN,(u,d,t)=>{bgPlant(t);
  pill('番号を見ても、どの事業者の番号か分からない。経路の前に、照会する',640,108,GOLD,{a:seg(u,.3,.9),size:19});
  const a=out(seg(u,.5,1.2));npBox(50,215,150,70,'着信',BLUE,a,{sub:'音声・SMS',size:22});
  npBox(330,200,300,100,'照会のデータベース',GOLD,a,{size:21,sub:'どの事業者の番号か'});
  npBox(860,170,200,56,'事業者 A',DIM,a,{size:19});npBox(860,274,200,56,'事業者 B',TEAL,a,{size:19,glow:u>3.6});
  arrow(204,250,326,250,DIM,{a,lw:3,h:10});arrow(634,236,856,198,DIM,{a:a*.5,lw:2.5,h:9});arrow(634,264,856,302,TEAL,{a:a*.9,lw:3,h:10});
  if(u>1.6&&u<3.6)packet([[204,250],[326,250]],seg(u,1.6,3.6),'番号',BLUE,{size:15});if(u>3.6&&u<5.4)packet([[634,264],[856,302]],seg(u,3.6,5.4),'経路',TEAL,{size:15});
  const b=out(seg(u,6.4,7.2));txt('ところが、2 つの台帳がずれると',640,372,20,RED,{w:900,a:b});
  npBox(220,410,320,80,'照会のデータベース',GOLD,b,{sub:'番号を移した、と記録',size:20});npBox(740,410,320,80,'回線の台帳',BLUE,b,{sub:'まだ持っている、と記録',size:20});
  txt('≠',640,450,52,RED,{w:900,a:seg(u,7.6,8.2),glow:RED});
  pill('番号を移したはずの利用者に、着信が届かなくなる',640,560,RED,{a:seg(u,9,9.6),size:20});
  pill('音声と SMS の到達に効く',640,612,GOLD,{a:seg(u,10.4,11),size:18})},'road');
cap(.5,6.2,'番号ポータビリティがあると、番号だけでは事業者が決まらない。経路の前に、どの事業者かを照会する。');
cap(6.5,12.5,'照会のデータベースと、回線の台帳がずれると、番号を移したはずの利用者に着信が届かない。');ev(1.6,'whoosh');ev(3.6,'whoosh');ev(7.6,'no');ev(9,'no');

scene(14,'IMSI の範囲を足すと、相手に作業が出る',TAGN,(u,d,t)=>{bgPlant(t);
  const a=out(seg(u,.3,1));card(50,200,300,230,GOLD,a,0);txt('自分の IMSI の範囲',200,236,21,GOLD,{w:900,a});
  rr(80,264,240,44,8,{fill:'rgba(217,184,74,.25)',stroke:GOLD,lw:2,a});txt('これまでの範囲',200,286,17,INK,{w:700,a});
  const n=seg(u,1.4,2.2);rr(80,330,240,44,8,{fill:'rgba(240,248,255,.15)',stroke:INK,lw:3,a:n,glow:INK});txt('新しい範囲',200,352,19,INK,{w:900,a:n});txt('先の見通しで、割り振る',200,402,15,DIM,{w:700,a:seg(u,2.4,3)});
  const F=[6.4,7.4,8.8,9.8,11,12],P=[0,1,2,3,4,5];
  P.forEach(i=>{const px=520+(i%3)*240,py=160+Math.floor(i/3)*190,aa=out(seg(u,2.4+i*.2,3+i*.2)),done=u>F[i];line(354,315,px,py+50,done?GREEN:DIM,2,{a:aa*.5,dash:[3,8]})});
  P.forEach(i=>{const px=520+(i%3)*240,py=160+Math.floor(i/3)*190,aa=out(seg(u,2.4+i*.2,3+i*.2)),done=u>F[i];
    npBox(px,py,210,120,'',done?GREEN:BLUE,aa);txt('相手の事業者',px+105,py+26,17,INK,{w:900,a:aa});
    txt(done?'設定完了':'設定の作業中',px+105,py+66,16,done?GREEN:GOLD,{w:900,a:aa});txt(done?'つながる':'つながらない',px+105,py+94,18,done?GREEN:RED,{w:900,a:aa})});
  if(u>3&&u<5.2)packet([[354,315],[520,210]],seg(u,3,5.2),'範囲の追加を知らせる文書',GOLD,{size:15});
  pill('相手の全事業者に、作業が発生する',640,540,GOLD,{a:seg(u,5.6,6.2),size:20});
  pill('終わるまで、その範囲の SIM がつながらない網が残る',640,590,RED,{a:seg(u,8,8.6)*(1-seg(u,12.2,12.6)),size:19});
  pill('範囲の割り振りは、先の見通しをもって決める',640,590,GREEN,{a:seg(u,12.6,13.2),size:20});npNote(1)},'cool');
cap(.5,5.6,'ローミングの相手は、IMSIの範囲を単位に経路を設定する。範囲を足すと、相手の全事業者に作業が出る。');
cap(5.9,13.5,'相手の設定が終わるまで、その範囲のSIMがつながらない網が残る。範囲は、先の見通しをもって決める。');ev(3,'whoosh');for(let i=0;i<6;i++)ev(6.4+[0,1,2.4,3.4,4.6,5.6][i],'tick');

scene(13,'返されたアドレスを、すぐ使い回さない',TAGN,(u,d,t)=>{bgPlant(t);
  const a=out(seg(u,.3,1));npBox(60,250,170,80,'端末 A',BLUE,a,{size:22});npBox(1050,250,170,80,'端末 B',TEAL,a,{size:22});
  card(400,200,480,150,GOLD,a,0);txt('出口（APN/DNN）ごとの在庫',640,230,20,GOLD,{w:900,a});
  for(let i=0;i<5;i++)rr(430+i*86,270,76,40,8,{fill:i===0?'rgba(8,16,30,.95)':'rgba(217,184,74,.15)',stroke:i===0?DIM:GOLD,lw:2,a,dash:i===0?[4,5]:null});
  const home=[468,290],A=[300,290],B=[980,290];let pp=home;
  const lerp=(p,q,k)=>[p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k];
  if(u>=1.4&&u<3)pp=lerp(home,A,seg(u,1.4,2.4));else if(u>=3&&u<3.8)pp=A;else if(u>=3.8&&u<4.8)pp=lerp(A,home,seg(u,3.8,4.8));else if(u>=4.8&&u<5.6)pp=home;else if(u>=5.6&&u<6.8)pp=lerp(home,B,seg(u,5.6,6.8));else if(u>=6.8)pp=B;
  if(u>=1.4){rr(pp[0]-38,pp[1]-20,76,40,8,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:3,glow:GOLD});txt('X',pp[0],pp[1],20,GOLD,{w:900})}
  if(u>2.6&&u<3.8)txt('A が使用中',150,360,16,BLUE,{w:900,a:seg(u,2.6,3)});
  if(u>=3.8&&u<5.6)txt('返却',360,262,18,GREEN,{w:900,a:seg(u,3.8,4.2)});
  if(u>3&&u<7.4){const q=seg(u,3.6,7.4),p2=along([[140,140],[960,140],[1000,290]],q);if(q>0&&q<1){circ(p2[0],p2[1],9,RED,{glow:RED});pill('A あての通信',p2[0],p2[1]-32,RED,{size:15})}}
  if(u>7.4)txt('✕',1135,205,36,RED,{w:900,a:seg(u,7.4,7.8)});
  if(u>7.6)pill('前の端末あての通信が、次の端末に届く',640,440,RED,{a:seg(u,7.6,8.2),size:20});
  if(u>9.4)pill('すぐに再利用しない',640,510,GREEN,{a:seg(u,9.4,10),size:21});
  pill('固定で渡す番号は、台帳で管理する',400,580,GOLD,{a:seg(u,10.6,11.2),size:17});pill('IPv6 の扱いも決める',880,580,TEAL,{a:seg(u,11.4,12),size:17});npNote(1)},'warm');
cap(.5,5.6,'IPアドレスは、出口ごとに在庫を持つ。端末Aが使っていたアドレスが、在庫へ返される。');
cap(5.9,10.6,'すぐ別の端末へ渡すと、前の端末あての通信が、次の端末に届いてしまう。すぐには再利用しない。');cap(10.9,12.6,'固定で渡す番号は台帳で管理し、IPv6の扱いも決める。');ev(1.6,'tick');ev(3.8,'tick');ev(5.6,'whoosh');ev(7.4,'no');ev(9.4,'ok');

scene(12,'端末の番号は、止める・組を見る',TAGN,(u,d,t)=>{bgPlant(t);
  const a=out(seg(u,.3,1));txt('盗難端末を止める',330,130,24,RED,{w:900,a});txt('回線と端末の組を見る',930,130,24,TEAL,{w:900,a});line(640,115,640,560,DIM,1.5,{a:a*.4,dash:[4,8]});
  npBox(50,290,140,70,'端末',BLUE,a,{sub:'IMEI',size:21});npBox(260,270,170,110,'EIR',GOLD,a,{sub:'機器識別の登録装置',ss:13,size:26});
  arrow(194,325,256,325,DIM,{a,lw:3,h:10});
  if(u>1.4&&u<3.2)packet([[194,325],[256,325]],seg(u,1.4,3.2),'照会',GOLD,{size:15});
  const s=out(seg(u,3.4,4.2));npBox(480,215,140,60,'盗難',RED,s,{size:21});npBox(480,380,140,60,'それ以外',GREEN,s,{size:19});
  arrow(434,300,476,250,RED,{a:s,lw:3,h:9});arrow(434,350,476,400,GREEN,{a:s,lw:3,h:9});
  txt('接続を止める',550,300,17,RED,{w:900,a:seg(u,4.4,5)});txt('接続を許す',550,466,17,GREEN,{w:900,a:seg(u,4.8,5.4)});
  // 右：組の検査
  const p=out(seg(u,.8,1.6));chip(720,330,64,{a:p});txt('IoT の SIM',720,380,16,INK,{w:700,a:p});
  npBox(960,215,220,64,'機器 A',GREEN,p,{size:20,sub:'登録された組',ss:14});npBox(960,380,220,64,'機器 B',BLUE,p,{size:20});
  const mv=seg(u,6,7.4),bad=u>7.4;
  line(756,320,956,255,bad?DIM:GREEN,3,{a:p*(bad?.4:1),dash:bad?[3,8]:null});
  if(u>6&&u<7.4){const q=along([[756,335],[956,410]],mv);circ(q[0],q[1],8,GOLD,{glow:GOLD})}
  if(bad){line(756,345,956,410,RED,3,{a:.9});txt('✕',860,385,34,RED,{w:900,a:seg(u,7.4,7.8)});txt('組が違う → 止める',1070,470,19,RED,{w:900,a:seg(u,7.8,8.4)})}
  pill('別の機器への差しかえの悪用を、防げる',930,540,GREEN,{a:seg(u,9,9.6),size:19});
  pill('IMEI は、端末の台帳で管理する',330,540,GOLD,{a:seg(u,9.8,10.4),size:19})},'tense');
cap(.5,5.6,'IMEIは、端末の台帳で管理する。盗難端末は、EIRで照会して、接続を止められる。');
cap(5.9,11.5,'回線と端末の組を検査すれば、IoTのSIMを別の機器へ差しかえる悪用を防げる。');ev(1.4,'whoosh');ev(4.4,'no');ev(7.4,'no');ev(9,'ok');

scene(14,'',TAGN,(u,d,t)=>{endcard(u,t,'発番、枯渇、経路を、分けて見る。','番号と識別子の資源管理')},'bright');
cap(.8,6.8,'返す、寝かせる、先を見て割り振る。番号は、限りある資源として管理する。');ev(2,'big');
