const TAG3=['ROAMING ACROSS THE BORDER',GREEN];
function border(a=1){line(640,150,640,540,'rgba(245,241,227,.35)',2,{dash:[10,10],a});line(640,440,640,540,'#c9ced8',6,{a});for(let i=0;i<6;i++)rr(560+i*28,452,28,12,0,{fill:i%2?'#F0756A':'#F5F1E3',a});rr(596,392,88,40,8,{fill:'rgba(6,12,24,.92)',stroke:INK,lw:2,a});txt('国境',640,413,20,INK,{w:900,a});txt('A国（ホーム網）',320,660,20,GOLD2,{w:900,a});txt('B国（訪問網）',960,660,20,TEAL,{w:900,a});line(0,628,636,628,GOLD,3,{a:a*.7});line(644,628,W,628,TEAL,3,{a:a*.7})}
function mini(cx,gy,sc,o={}){x.save();x.translate(cx,gy);x.scale(sc,sc);car(0,0,Object.assign({lights:1},o));x.restore()}
function pcl(pts,p,label,col){if(p<=0||p>=1)return;const q=along(pts,ease(p));rr(q[0]-17,q[1]-13,34,26,4,{fill:'#2a2110',stroke:col,lw:2.5,glow:col});line(q[0],q[1]-13,q[0],q[1]+13,col,2,{a:.6});if(label)pill(label,q[0],q[1]-36,col,{size:16})}
const CA=[136,422],BT=[260,370];
function rmap(t,hl={},o={}){bgPlant(t);const A=k=>hl[k]?1:.45;
  rr(40,150,560,410,22,{fill:'rgba(92,195,199,.05)',stroke:TEAL,lw:2.5,dash:[10,8]});txt('訪問網（外国の事業者）',64,180,19,TEAL,{al:'left',w:900});
  rr(680,150,560,410,22,{fill:'rgba(217,184,74,.05)',stroke:GOLD,lw:2.5,dash:[10,8]});txt('ホーム網（契約している事業者）',704,180,19,GOLD2,{al:'left',w:900});
  pill('事業者間の中継網（IPX）',640,118,INK,{size:16});line(640,138,640,560,'rgba(245,241,227,.25)',2,{dash:[4,8]});
  line(60,500,330,500,'rgba(92,195,199,.45)',2);mini(130,500,.5,{a:A('car')});tower(260,500,130,'',{a:A('car')});
  box(340,205,200,66,'移動管理',GOLD,{a:A('mme'),size:19,glow:!!hl.mme});box(340,332,200,66,'S-GW',TEAL,{a:A('sgw'),size:19,glow:!!hl.sgw});
  if(o.lbo){box(340,452,200,66,'P-GW（現地）',TEAL,{a:A('vpgw'),size:19,glow:!!hl.vpgw});box(340,596,200,60,'インターネット',BLUE,{a:A('vnet'),size:18,glow:!!hl.vnet})}
  box(760,205,220,66,'加入者データベース',GOLD,{a:A('hss'),size:18,glow:!!hl.hss});
  if(o.data){box(760,332,200,66,'P-GW（自国）',GOLD,{a:A('hpgw'),size:19,glow:!!hl.hpgw});box(1030,332,180,66,'サーバー',GREEN,{a:A('srv'),size:19,glow:!!hl.srv})}}

scene(6,'',TAG3,(u,d,t)=>{bgSky(t,.66,0);border(seg(u,.3,1));mini(250,540,.8);title('国境を越えるクルマ','国際ローミング：契約はホーム網、無線は訪問網',seg(u,.6,1.6),{y:210,size:72})},'road');
cap(1,5.6,'走っているうちに、国が変わる。それでも通信は続く。その裏側を見てみよう。');ev(.6,'ping');

scene(13,'国境へ ＝ 自分の網が遠ざかる',TAG3,(u,d,t)=>{bgSky(t,.68,0);border();const cx=150+440*seg(u,1,11),an=[cx+12*.8,540-156*.8],s=clamp(1.15-(cx-250)/330);
  tower(250,540,200,'ホーム網の基地局',{lc:GOLD2,col:GOLD});tower(900,540,200,'訪問網X',{a:.5});tower(1100,540,200,'訪問網Y',{a:.5,col:BLUE});
  waves(an,[250,340],t,GOLD,.9*s,2);mini(cx,540,.8);rr(cx-44,330,88,62,10,{fill:'rgba(6,12,24,.85)',stroke:'rgba(147,160,181,.5)',lw:1.5});meter(cx-18,372,'自網',s,s>.3);
  pill('電波が弱い',cx,300,RED,{a:seg(u,8.6,9.2),size:16})},'road');
cap(.5,6,'クルマが国境に近づく。自分の国の電波は、だんだん届かなくなる。');cap(6.3,12.6,'国境の向こうに立っているのは、別の事業者の基地局だ。');ev(8.6,'no');

scene(14,'網を選ぶ ＝ どの事業者につなぐか',TAG3,(u,d,t)=>{bgSky(t,.72,0);border();const cx=590+170*ease(seg(u,.3,2.6)),an=[cx+10,415],pk=seg(u,5.4,6);
  tower(250,540,200,'ホーム網の基地局',{a:.4,on:.3,col:GOLD});tower(900,540,200,'訪問網X',{lc:pk>0?GREEN:DIM,col:pk>0?GREEN:TEAL});tower(1100,540,200,'訪問網Y',{col:BLUE,a:1-.5*pk});
  for(const T_ of[[900,340,TEAL],[1100,340,BLUE]]){const k=(t*.5+(T_[0]>1000?.5:0))%1;ring(T_[0],T_[1],16+k*110,T_[2],(1-k)*.6*(T_[0]>1000?1-.6*pk:1),2)}
  if(pk>0)waves(an,[900,340],t,GREEN,.9*pk,2);mini(cx,540,.8);
  const a=seg(u,2.8,3.4);rr(690,150,300,130,14,{fill:'rgba(6,12,24,.94)',stroke:GOLD,lw:2.5,a,glow:GOLD});chip(718,178,26,{a});txt('優先リスト（SIMの中）',740,179,17,GOLD2,{al:'left',w:900,a});
  txt('1. 訪問網X',722,220,21,pk>0?GREEN:INK,{al:'left',w:900,a});check(880,220,22,GREEN,pk);txt('2. 訪問網Y',722,254,21,DIM,{al:'left',w:700,a});
  const st=seg(u,9,12);if(st>0&&st<1){const arc=[];for(let i=0;i<=16;i++){const q=i/16;arc.push([250+(cx-250)*q,330-150*Math.sin(Math.PI*q)])}pcl(arc,st,'ホーム網からの誘導',GOLD)}},'cool');
cap(.5,5,'国境を越えた。つなげる網が、ここには複数ある。');cap(5.3,9,'どれを選ぶかは、SIMの中の優先リストで決まる。');cap(9.3,13.6,'ホーム網の側から、つなぐ先を誘導することもある。');ev(2.8,'click');ev(5.4,'ok');ev(9,'whoosh');

scene(16,'照会 ＝ 訪問網がホーム網に尋ねる',TAG3,(u,d,t)=>{rmap(t,{car:1,mme:u>2.6,hss:u>4.6&&u<9.4});waves(CA,BT,t,TEAL,.7,2);
  line(540,238,760,238,'rgba(217,184,74,.4)',2,{dash:[4,8]});line(BT[0],BT[1],340,238,'rgba(217,184,74,.4)',2,{dash:[4,8]});
  pcl([CA,BT,[340,238]],seg(u,1,3),'登録したい',GOLD);pcl([[540,238],[760,238]],seg(u,3.3,5.8),'この加入者は？',TEAL);pcl([[760,238],[540,238]],seg(u,6.4,9.2),'認証の材料・契約内容',GOLD);
  pcl([[340,238],BT,CA],seg(u,9.5,10.8),'問題',TEAL);pcl([CA,BT,[340,238]],seg(u,10.9,12.2),'答え',GREEN);
  pill('鍵そのものは外へ出さない',870,300,GOLD2,{a:win(u,6.6,10,.3),size:16});banner('ローミング 登録完了',GREEN,win(u,12.4,15.6,.3),430,28)},'deep');
cap(.5,5.6,'訪問網は、このクルマを知らない。だからホーム網の加入者データベースに尋ねる。');cap(5.9,10.2,'ホーム網は、本人確認の材料と契約内容を返す。鍵そのものは渡さない。');cap(10.5,15.5,'訪問網がそれを使って認証し、登録が完了する。');
ev(1,'up');ev(3.3,'blip');ev(6.4,'dn');ev(9.5,'up');ev(10.9,'dn');ev(12.4,'big');

scene(15,'データの道 その1 ＝ ホームルーテッド',TAG3,(u,d,t)=>{rmap(t,{car:1,sgw:1,hpgw:1,srv:1},{data:1});const P1=[CA,BT,[340,365]],P2=[[540,365],[760,365]],P3=[[960,365],[1030,365]],g=ease(seg(u,.6,3));
  pipe(P1,g,TEAL,{flow:u});pipe(P2,ease(seg(u,1.6,3.6)),TEAL,{flow:u});pipe(P3,ease(seg(u,3,4)),TEAL,{flow:u});
  const k=((u-4)%5)/5;if(u>4&&u<14){pcl(P1,k*3,'',GOLD);pcl(P2,k*3-1,'',GOLD);pcl(P3,k*3-2,'',GOLD)}
  banner('出口は自国（ホームルーテッド）',GOLD,win(u,4.4,14.4,.3),470,26);pill('管理は自国と同じ',860,430+90,GREEN,{a:win(u,7,14.4,.3),size:16});pill('遠回りで、遅れが出やすい',1060,430+90,RED,{a:win(u,9,14.4,.3),size:16})},'road');
cap(.5,6,'データの道は2通り。ひとつは、いったん自国まで運んでから外へ出す方法。');cap(6.3,14.5,'ホームルーテッド。自国と同じように管理できるが、遠回りになる。');ev(.6,'whoosh');ev(4.4,'ok');

scene(14,'データの道 その2 ＝ ローカルブレイクアウト',TAG3,(u,d,t)=>{rmap(t,{car:1,sgw:1,vpgw:1,vnet:1},{lbo:1,data:1});const P1=[CA,BT,[340,365]],P2=[[440,398],[440,452]],P3=[[440,518],[440,596]];
  pipe(P1,ease(seg(u,.6,2.4)),TEAL,{flow:u});pipe(P2,ease(seg(u,2,3)),TEAL,{flow:u});pipe(P3,ease(seg(u,2.8,3.8)),TEAL,{flow:u});
  const k=((u-4)%3.4)/3.4;if(u>4&&u<13){pcl(P1,k*2.2,'',GOLD);pcl(P2,k*4-2.2,'',GOLD);pcl(P3,k*4-3,'',GOLD)}
  rr(700,430,520,110,16,{fill:'rgba(6,12,24,.94)',stroke:TEAL,lw:2.5,a:seg(u,4.2,4.8),glow:TEAL});txt('出口は現地（ローカルブレイクアウト）',960,464,22,TEAL,{w:900,a:seg(u,4.2,4.8)});txt('近くて速い',850,508,18,GREEN,{w:700,a:seg(u,6.5,7)});txt('事業者どうしの取り決めが要る',1050,508,18,RED,{w:700,a:seg(u,8.4,8.9)})},'road');
cap(.5,6,'もうひとつは、現地でそのまま外へ出す方法。ローカルブレイクアウト。');cap(6.3,13.5,'近くて速い。ただし、事業者どうしの取り決めが要る。');ev(.6,'whoosh');ev(4.2,'ok');

scene(10,'精算 ＝ 使った分を事業者どうしで',TAG3,(u,d,t)=>{rmap(t,{mme:1,hss:1});line(540,238,760,238,'rgba(217,184,74,.4)',2,{dash:[4,8]});
  pcl([[540,238],[760,238]],seg(u,1,4),'利用の記録',TEAL);pcl([[760,300],[540,300]],seg(u,4.6,7.6),'精算',GOLD);
  txt('クルマの持ち主には、ホーム網からまとめて請求',960,430,20,INK,{w:700,a:seg(u,5,6)})},'bright');
cap(.5,9.5,'使った分の記録は、訪問網からホーム網へ。事業者どうしで精算する。');ev(1,'up');ev(4.6,'dn');ev(7.6,'ding');

scene(14,'',TAG3,(u,d,t)=>{endcard(u,t,'契約はホーム網、無線は訪問網。','国際ローミング：選ぶ・尋ねる・運ぶ')},'bright');
cap(.8,6.5,'国境を越えても通信が続くのは、網どうしが協力しているからだ。');ev(2,'big');
