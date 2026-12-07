const TAGN=['EPC NODES',TEAL];
// 装置の並び（中心x, 中心y, 幅, 名前, 一言, 色）
const NRN={ue:[70,470,100,'端末','',GREEN],enb:[250,470,190,'基地局','eNodeB',GOLD],sgw:[530,470,190,'S-GW','基地局側の足場',GOLD],pgw:[830,470,190,'P-GW','外への出入口',GOLD],net:[1150,470,150,'外部の網','',DIM],hss:[250,230,190,'HSS','加入者の台帳',BLUE],mme:[530,230,190,'MME','端末の管理係',BLUE],pcrf:[830,230,190,'PCRF','ルールを決める係',BLUE]};
const NRC={sm:[[250,470],[530,230]],s6a:[[250,230],[530,230]],s11:[[530,230],[530,470]],gx:[[830,230],[830,470]]};
const NRL={sm:['S1-MME',352,345],s6a:['S6a',390,208],s11:['S11',562,350],gx:['Gx',860,350]};
function nrNode(k,a=1,o={}){const n=NRN[k],c=o.col||n[5];rr(n[0]-n[2]/2,n[1]-48,n[2],96,14,{fill:'rgba(8,16,30,.96)',stroke:c,lw:o.hl?4:2.5,a,glow:o.hl?c:null});txt(n[3],n[0],n[1]-(n[4]?13:0),22,INK,{w:900,a});if(n[4])txt(n[4],n[0],n[1]+21,14,DIM,{w:700,a})}
function nrData(a,t,flow=1,w=7){line(250,470,1150,470,GOLD,w,{a:a*.85,glow:GOLD,blur:10});if(flow)for(let i=0;i<6;i++){const p=((t*.22)+i/6)%1;circ(250+p*900,470,6,GOLD2,{a:a*flow,glow:GOLD})}}
function nrCtl(keys,a,t,flow=1,lab=1){keys.forEach(k=>{const c=NRC[k];line(c[0][0],c[0][1],c[1][0],c[1][1],BLUE,3,{a});if(flow)for(let i=0;i<2;i++){const q=along(c,((t*.3)+i/2)%1);circ(q[0],q[1],5,BLUE,{a:a*flow,glow:BLUE})}if(lab){const l=NRL[k];txt(l[0],l[1],l[2],14,DIM,{w:700,a,al:k==='s11'||k==='gx'?'left':'center'})}})}
function nrCard(px,py,w,h,col,a,ti,ls){card(px,py,w,h,col,a,0);txt(ti,px+24,py+26,21,col,{al:'left',w:900,a});ls.forEach((l,i)=>txt(l,px+24,py+58+i*24,15,INK,{al:'left',w:700,a}))}

scene(6,'',TAGN,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);nrData(a*.12,t,0,5);nrCtl(['sm','s11','s6a','gx'],a*.12,t,0,0);['enb','sgw','pgw','mme','hss','pcrf'].forEach(k=>nrNode(k,a*.12));title('4Gコアの登場人物','だれが、何を受け持つのか',a,{y:350,size:78})},'warm');
cap(1,5.6,'4Gのコアネットワークは、受け持ちのちがう装置の集まりだ。制御の道と、データの道が、分かれている。');ev(.6,'ding');

scene(15,'全体を一枚で ＝ 3つに分けて眺める',TAGN,(u,d,t)=>{bgPlant(t);const aD=out(seg(u,.6,1.6)),aC=out(seg(u,5,6)),aH=out(seg(u,9.4,10.4));
  nrData(aD,t,1);nrCtl(['sm','s11'],aC,t,1);nrCtl(['s6a','gx'],aH,t,1);
  ['enb','sgw','pgw','net'].forEach(k=>nrNode(k,aD));['mme'].forEach(k=>nrNode(k,aC));['hss','pcrf'].forEach(k=>nrNode(k,aH));
  txt('ユーザーデータを運ぶ装置（金の太線）',640,560,22,GOLD,{w:900,a:aD});txt('端末を管理する制御の装置（青い線）',530,140,20,BLUE,{w:900,a:aC});
  txt('契約の台帳',250,140,18,BLUE,{w:900,a:aH});txt('ルールの係',830,140,18,BLUE,{w:900,a:aH});
  pill('データが通るのは、基地局 → S-GW → P-GW → 外部の網だけ',640,612,GOLD,{a:seg(u,12,12.8),size:19})},'cool');
cap(.5,5,'まず、ユーザーのデータを運ぶ装置。基地局から、S-GW、P-GW、そして外の網へ。データの道は、この1本だ。');
cap(5.3,9.6,'次に、端末を一台ずつ管理する制御の装置、MME。基地局とS-GWへ、制御の線がのびる。');
cap(9.9,14.5,'そして、契約の台帳と、ルールを決める係。データは、MMEも、この2つも通らない。');ev(.8,'tick');ev(5,'tick');ev(9.4,'tick');ev(12,'ok');

scene(12,'MME ＝ 端末を一台ずつ管理する、制御の中心',TAGN,(u,d,t)=>{bgPlant(t);
  const S=[['端末',230,190],['基地局',100,480],['S-GW',230,480],['HSS',360,480]];S.forEach((s,i)=>{const a=out(seg(u,.8+i*.3,1.4+i*.3));line(230,i?388:292,s[1],i?s[2]-22:s[2]+22,BLUE,3,{a});for(let k=0;k<2;k++){const q=along([[230,i?388:292],[s[1],i?s[2]-22:s[2]+22]],((t*.3)+k/2)%1);circ(q[0],q[1],5,BLUE,{a,glow:BLUE})}});
  S.forEach((s,i)=>{const a=out(seg(u,.8+i*.3,1.4+i*.3));pill(s[0],s[1],s[2],i?GOLD:GREEN,{a,size:16})});
  rr(125,300,210,90,14,{fill:'rgba(8,16,30,.96)',stroke:BLUE,lw:3,glow:BLUE});txt('MME',230,332,26,INK,{w:900});txt('端末の管理係',230,367,15,DIM,{w:700});
  const R=[['認証と暗号','端末と直接やり取り（NAS）し、認証と暗号化・改ざん検知を行う'],['居場所と呼び出し','端末の登録範囲の一覧（TAI list）を持ち、待ち受けの端末を呼び出す'],['相手の選択','端末ごとに、S-GW と P-GW を選ぶ'],['通り道（ベアラ）の管理','デフォルトベアラと専用ベアラの確立・変更・解放'],['契約の取得','HSS から認証ベクトルと加入データを取り、契約に沿って許可する']];
  R.forEach((r,i)=>{const a=out(seg(u,1.4+i*1.5,2.1+i*1.5));nrCard(440,115+i*88,790,78,BLUE,a,r[0],[r[1]])});
  pill('MME はユーザーデータを通さない',230,560,RED,{a:seg(u,9.4,10),size:19})},'road');
cap(.5,6.6,'MMEは、端末を一台ずつ管理する制御の装置だ。認証と暗号、居場所の登録と呼び出し、相手の選択を受け持つ。');
cap(6.9,11.5,'通り道の管理や、契約の取得もする。けれど、ユーザーのデータそのものは、MMEを通らない。');for(let i=0;i<5;i++)ev(1.4+i*1.5,'tick');ev(9.4,'ok');

scene(11,'MME が止まると ＝ データは流れ続ける',TAGN,(u,d,t)=>{bgPlant(t);const dead=u>3.2;nrData(1,t,1);
  nrCtl(['sm','s11','s6a','gx'],dead?.3:1,t,dead?0:1,0);['enb','sgw','pgw','net','hss','pcrf'].forEach(k=>nrNode(k,1));nrNode('mme',1,{col:dead?RED:BLUE,hl:dead});
  if(dead){const a=seg(u,3.2,3.8);line(500,200,560,260,RED,6,{a});line(560,200,500,260,RED,6,{a})}
  pill('止まる：新しい接続・移動・呼び出し',640,130,RED,{a:seg(u,4,4.6),size:19});
  pill('流れ続ける：すでにつながっている通信',640,560,GREEN,{a:seg(u,6,6.6),size:19});pill('ただし、その間に移動や再接続をした端末は救えない',640,610,GOLD,{a:seg(u,8.4,9),size:18})},'tense');
cap(.5,5.6,'もし、MMEが止まったら。新しい接続も、移動も、呼び出しも、止まってしまう。');
cap(5.9,10.5,'ただし、すでにつながっている通信は、MMEを通っていないので、ふつうは流れ続ける。制御とデータを分けた利点だ。');ev(3.2,'alarm');ev(6,'ok');ev(8.4,'no');

scene(14,'S-GW ＝ 基地局側の足場',TAGN,(u,d,t)=>{bgPlant(t);
  const A=[210,230],B=[210,430],SG=[620,330],PG=[940,330],NT=[1170,330],MM=[620,130];
  const k1=seg(u,4,6),idle=seg(u,8,8.6),ph2=u>8.2;
  line(NT[0],NT[1],PG[0],PG[1],GOLD,7,{a:.85});line(PG[0],PG[1],SG[0],SG[1],GOLD,7,{a:.85});
  const la=ph2?0:(1-k1);if(la>0)line(SG[0],SG[1],A[0],A[1],GOLD,7,{a:.85*la});if(!ph2&&k1>0)path([SG,B],k1,GOLD,7,{a:.85});if(ph2)line(SG[0],SG[1],B[0],B[1],GOLD,7,{a:.85*(1-idle),dash:idle>0?[8,10]:null});
  line(MM[0],MM[1],SG[0],SG[1],BLUE,3,{a:seg(u,8.6,9)});if(ph2){const m=seg(u,12,13.2);if(m>0)path([MM,[B[0]+85,B[1]]],m,BLUE,3,{a:.9})}
  {for(let i=0;i<5;i++){const p=((t*.25)+i/5)%1;const e=ph2?SG:(k1>=1?B:A);const q=along([NT,PG,SG,e],p);circ(q[0],q[1],6,GOLD2,{glow:GOLD})}}
  if(ph2){for(let i=0;i<3;i++){const a=seg(u,9+i*.5,9.5+i*.5);rr(SG[0]-45+i*34,398,28,22,4,{fill:GOLD2,stroke:GOLD,lw:2,a})}}
  [['enb',A,'基地局A'],['enb',B,'基地局B']].forEach((n,i)=>{rr(n[1][0]-85,n[1][1]-40,170,80,14,{fill:'rgba(8,16,30,.96)',stroke:GOLD,lw:2.5});txt(n[2],n[1][0],n[1][1]-9,21,INK,{w:900});txt('eNodeB',n[1][0],n[1][1]+20,14,DIM,{w:700})});
  rr(SG[0]-85,SG[1]-45,170,90,14,{fill:'rgba(8,16,30,.96)',stroke:GOLD,lw:4,glow:GOLD});txt('S-GW',SG[0],SG[1]-10,24,INK,{w:900});txt('基地局側の足場',SG[0],SG[1]+22,14,DIM,{w:700});
  rr(PG[0]-85,PG[1]-45,170,90,14,{fill:'rgba(8,16,30,.96)',stroke:GOLD,lw:2.5});txt('P-GW',PG[0],PG[1]-10,24,INK,{w:900});txt('外への出入口',PG[0],PG[1]+22,14,DIM,{w:700});
  rr(NT[0]-50,NT[1]-35,100,70,12,{fill:'rgba(8,16,30,.96)',stroke:DIM,lw:2.5});txt('外部の網',NT[0],NT[1],16,INK,{w:900});
  rr(MM[0]-85,MM[1]-40,170,80,14,{fill:'rgba(8,16,30,.96)',stroke:BLUE,lw:2.5,glow:ph2&&u>11.6?BLUE:null});txt('MME',MM[0],MM[1]-9,22,INK,{w:900});txt('端末の管理係',MM[0],MM[1]+20,14,DIM,{w:700});
  const tx=70,ty=A[1]+(B[1]-A[1])*(ph2?1:ease(k1));circ(tx,ty,13,GREEN,{glow:GREEN});txt('端末',tx,ty+30,14,GREEN,{w:900});if(ph2)txt('zzz',tx+8,ty-26,20,DIM,{w:900,a:.5+.5*Math.sin(t*3)});
  pill('基地局が変わっても、S-GW は動かない',700,560,GOLD,{a:seg(u,.6,1.2)*(1-seg(u,8,8.4)),size:19});pill('P-GW や外部の網から見た経路は、変わらない',700,610,GREEN,{a:seg(u,6.2,6.8)*(1-seg(u,8,8.4)),size:18});
  pill('待ち受けの間は、下りデータを溜める',700,560,TEAL,{a:seg(u,9,9.6),size:19});pill('そして MME に知らせて、呼び出させる',700,610,BLUE,{a:seg(u,10.8,11.4),size:19});
  if(u>9.4&&u<12.4)packet([[SG[0],SG[1]-45],[MM[0],MM[1]+40]],seg(u,10.6,12),'データが届いた',BLUE)},'cool');
cap(.5,6.6,'S-GWは、基地局とP-GWの間でデータを中継する。端末が基地局を移っても、基地局側の足場として動かない。');
cap(8.4,14,'端末が待ち受けのあいだにデータが届くと、S-GWは一時的に溜め、MMEに知らせる。MMEが、端末を呼び出す。');ev(4,'whoosh');ev(6.2,'ok');ev(10.6,'whoosh');ev(12.6,'ping');

scene(11,'P-GW ＝ 外の網への出入口',TAGN,(u,d,t)=>{bgPlant(t);
  line(155,330,550,330,GOLD,7,{a:.85});for(let i=0;i<6;i++){const p=((t*.2)+i/6)%1,px=155+p*395,bad=i%3===2&&u>5.5;if(bad&&px>330){continue}circ(px,330,6,bad?RED:GOLD2,{glow:bad?RED:GOLD})}
  rr(45,295,110,70,12,{fill:'rgba(8,16,30,.96)',stroke:GOLD,lw:2.5});txt('S-GW',100,330,20,INK,{w:900});
  rr(220,255,220,150,16,{fill:'rgba(8,16,30,.96)',stroke:GOLD,lw:4,glow:GOLD});txt('P-GW',330,312,30,INK,{w:900});txt('外の網への出入口',330,356,15,DIM,{w:700});
  rr(550,295,100,70,12,{fill:'rgba(8,16,30,.96)',stroke:DIM,lw:2.5});txt('外部の網',600,330,16,INK,{w:900});
  if(u>5.5){const a=seg(u,5.5,6.2);line(330,400,330,440,RED,3,{a});txt('合わないものは止める',330,462,16,RED,{w:900,a})}
  const R=[['アドレスの割り当て',['端末に、IP アドレスを払い出す。使っている間は同じ P-GW のままなので、','アドレスは変わらない']],['ルールの実行（PCEF）',['PCRF から Gx で受けたルールに従い、','パケットの選別・遮断・帯域の制限を行う']],['課金情報の生成',['オンライン課金とオフライン課金の','情報を作る']],['通り道への振り分け',['下りパケットを TFT と照合し、','どのベアラ（通り道）に載せるかを決める']]];
  R.forEach((r,i)=>{const a=out(seg(u,1+i*1.5,1.7+i*1.5));nrCard(690,120+i*118,540,104,GOLD,a,r[0],r[1])});
  pill('アドレスが変わらないのは、同じ P-GW に出入りしているから',330,560,TEAL,{a:seg(u,8.6,9.2),size:16})},'road');
cap(.5,6,'P-GWは、端末のデータ接続の終点だ。外の網へ出入りする門で、端末にIPアドレスを払い出す。');
cap(6.3,10.5,'PCRFから受けたルールに従って、通信を選別し、帯域を制限する。課金の情報も作る。');for(let i=0;i<4;i++)ev(1+i*1.5,'tick');ev(5.5,'no');

scene(12,'HSS と PCRF ＝ 置き場と、決める係',TAGN,(u,d,t)=>{bgPlant(t);
  const H=[['加入データ',['IMSI と MSISDN の対応、契約している接続先（APN）と','品質の既定値、アクセス制限（接続を許す無線の種類など）']],['登録先の記憶',['いま、どの MME に登録されているかを覚える。','別の MME へ移ったら、前の MME に知らせて掃除させる']],['認証ベクトルの生成',['同じ箱の中の AuC が、SIM と共有する','秘密鍵 K を使って作る']]];
  const P=[['決めるのは、ここ',['この通信にどの品質を与え、','どう課金するかを、ルールとして決める']],['ルールを送る（Gx）',['端末のデータ接続ごとに、','ルール（PCC ルール）を P-GW へ送りこむ']],['実行はしない',['実行するのは P-GW。','PCRF 自身は、ユーザーデータを見ない']]];
  txt('HSS ＝ 加入者データの置き場',340,128,23,BLUE,{w:900,a:seg(u,.4,1)});txt('PCRF ＝ ポリシーと課金のルールを決める',930,128,23,BLUE,{w:900,a:seg(u,.4,1)});
  H.forEach((r,i)=>{const a=out(seg(u,.8+i*1.5,1.5+i*1.5));nrCard(40,152+i*112,600,100,BLUE,a,r[0],r[1])});
  P.forEach((r,i)=>{const a=out(seg(u,5+i*1.5,5.7+i*1.5));nrCard(660,152+i*112,580,100,TEAL,a,r[0],r[1])});
  const q=[[210,550],[420,550]],r=[[820,550],[1030,550]];line(210,550,420,550,BLUE,3,{a:seg(u,3,3.6)});line(820,550,1030,550,BLUE,3,{a:seg(u,8,8.6)});
  if(u>3.6)packet([[210,550],[420,550]],((u-3.6)*.35)%1,'S6a で問い合わせ',BLUE);if(u>8.6)packet([[820,550],[1030,550]],((u-8.6)*.35)%1,'ルールを送る',TEAL);
  [['MME',140,550,BLUE,3],['HSS',480,550,BLUE,3],['PCRF',760,550,TEAL,8],['P-GW',1100,550,GOLD,8]].forEach(n=>{const a=seg(u,n[4],n[4]+.6);rr(n[1]-60,n[2]-26,120,52,10,{fill:'rgba(8,16,30,.96)',stroke:n[3],lw:2.5,a});txt(n[0],n[1],n[2],19,INK,{w:900,a})})},'cool');
cap(.5,5,'HSSは、事業者のホーム網にある加入者の台帳だ。契約の内容と、端末の登録先を覚えている。認証の材料も、ここで作る。');
cap(5.3,11.5,'PCRFは、この通信にどの品質を与え、どう課金するかを決める。ただ、実行するのはP-GWで、PCRF自身はデータを見ない。');for(let i=0;i<3;i++){ev(.8+i*1.5,'tick');ev(5+i*1.5,'tick')}

scene(15,'Attach ＝ 電源を入れて、道ができるまで（主な流れ）',TAGN,(u,d,t)=>{bgPlant(t);
  const C={ue:[70,470],enb:[250,470],sgw:[530,470],pgw:[830,470],hss:[250,230],mme:[530,230],pcrf:[830,230]};
  const ST=[[['ue','enb','mme'],'端末 → 基地局 → MME：接続したい（Attach Request）'],[['mme','hss'],'MME → HSS：認証ベクトルをもらう'],[['mme','enb','ue','enb','mme'],'MME ⇄ 端末：相互認証と、NAS のセキュリティ確立'],[['mme','hss'],'MME → HSS：位置登録と、加入データの取得'],[['mme','sgw','pgw'],'MME → S-GW → P-GW：デフォルトベアラの作成'],[['pgw','pcrf'],'P-GW → PCRF：ポリシーの取得'],[['mme','enb','ue'],'MME → 基地局 → 端末：無線側の設定と Attach Accept']];
  const T0=1.2,DT=1.9,cur=Math.min(6,Math.max(0,Math.floor((u-T0)/DT)));
  line(70,470,250,470,GREEN,3,{dash:[5,7],a:.8});line(250,470,1150,470,GOLD,6,{a:.55});['sm','s11','s6a','gx'].forEach(k=>{const c=NRC[k];line(c[0][0],c[0][1],c[1][0],c[1][1],BLUE,3,{a:.6})});
  ST.forEach((s,i)=>{const p=seg(u,T0+i*DT,T0+i*DT+DT*.85);if(p>0&&p<1){const pts=s[0].map(k=>C[k]);path(pts,p,i===1||i===3?BLUE:BLUE,6,{a:.9,glow:BLUE});const q=along(pts,ease(p));circ(q[0],q[1],9,GOLD2,{glow:GOLD,blur:22});circ(q[0],q[1],4,'#fff')}});
  ['ue','enb','sgw','pgw','hss','mme','pcrf'].forEach(k=>{const act=u>=T0&&ST[cur][0].includes(k)&&u<T0+7*DT;nrNode(k,1,{hl:act})});
  for(let i=0;i<7;i++){const on=u>=T0+i*DT,now=cur===i&&u<T0+7*DT&&on;circ(400+i*80,560,17,now?GOLD:(on?TEAL:DIM),{a:on?1:.45,glow:now?GOLD:null});txt(String(i+1),400+i*80,560,16,on?'#0b1220':INK,{w:900,a:on?1:.6})}
  if(u>=T0&&u<T0+7*DT)pill(ST[cur][1],640,612,GOLD,{size:19});
  pill('主な流れ。だれが、だれに頼むかだけを見る',640,150,TEAL,{a:seg(u,.4,1),size:17})},'road');
cap(.5,7.6,'最初の接続（Attach）で、装置が呼ばれる順番を見よう。まず端末が接続を求め、MMEがHSSから認証の材料をもらう。');
cap(7.9,14.5,'端末と相互に認証し、位置と契約を確かめる。そして通り道を作り、PCRFからルールをもらい、端末へ返事をする。');for(let i=0;i<7;i++)ev(1.2+i*1.9,'tick');

scene(10,'つまずきやすい取りちがい',TAGN,(u,d,t)=>{bgPlant(t);R3(u,[['PCRF は「決める」、P-GW は「実行する」','効いていないときは、決めたのか、実行したのかを分けて見る',TEAL],['S-GW は、アドレスを割り当てない','アドレスを割り当てるのは、P-GW（または P-GW が任せた先）',GOLD],['HSS は「計算」、MME は「照合」','HSS が期待値を入れて渡し、端末の答えと比べるのは MME',BLUE]],'役割を分けて見ると、迷わない',GOLD)},'bright');
cap(.5,5.6,'PCRFは決める係で、P-GWは実行する係。S-GWはアドレスを割り当てない。それはP-GWの仕事だ。');
cap(5.9,9.5,'認証の答えを計算するのはHSS。けれど、端末の答えと見くらべるのは、MMEである。');for(let i=0;i<3;i++)ev(.6+i*2.6,'ok');

scene(14,'',TAGN,(u,d,t)=>{endcard(u,t,'制御の道と、データの道。','4Gコアの登場人物：分けて持つから、止まっても流れ続ける')},'bright');
cap(.8,6.5,'役割を分けたからこそ、制御の装置が止まっても、すでにあるデータの道は流れ続ける。');ev(2,'big');
