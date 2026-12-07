const TAGM=['THE JOURNEY OF ONE SMS',TEAL];
function ph(px,py,col,a=1,on=0){rr(px-24,py-44,48,88,10,{fill:'rgba(8,16,30,.95)',stroke:on?GOLD:col,lw:3,a,glow:on?GOLD:null});rr(px-16,py-32,32,54,3,{fill:on?'#3a2d08':'#111c30',a})}
function env(pts,p,label,col){if(p<=0||p>=1)return;const q=along(pts,ease(p));rr(q[0]-20,q[1]-14,40,28,5,{fill:'#1c2431',stroke:col,lw:2.5,glow:col});x.save();x.strokeStyle=col;x.lineWidth=2;x.beginPath();x.moveTo(q[0]-20,q[1]-14);x.lineTo(q[0],q[1]+2);x.lineTo(q[0]+20,q[1]-14);x.stroke();x.restore();if(label)pill(label,q[0],q[1]-38,col,{size:16})}
const A_=[130,430],TA_=[300,340],SC_=[640,230],DB_=[640,470],TB_=[980,340],B_=[1150,430];
function stg(t,o={}){bgPlant(t);const h=o.hl||{};ph(A_[0],A_[1]+40,TEAL);txt('送る人',A_[0],A_[1]+110,17,INK,{w:900});ph(B_[0],B_[1]+40,GREEN,o.bA??1,o.bOn);txt('受ける人',B_[0],B_[1]+110,17,INK,{w:900,a:o.bA??1});tower(TA_[0],520,180,'',{});tower(TB_[0],520,180,'',{a:o.tbA??1});
  box(SC_[0]-120,SC_[1]-45,240,90,'SMSセンター',GOLD,{ly:34,sub:'預かって、届ける',size:22,glow:!!h.sc});box(DB_[0]-120,DB_[1]-40,240,80,'加入者データベース',BLUE,{ly:30,sub:'いまどこにいるか',size:18,glow:!!h.db});
  line(TA_[0],TA_[1],SC_[0]-120,SC_[1],DIM,2,{dash:[4,8]});line(SC_[0]+120,SC_[1],TB_[0],TB_[1],DIM,2,{dash:[4,8]});line(SC_[0],SC_[1]+45,DB_[0],DB_[1]-40,DIM,2,{dash:[4,8]})}
const UP=[[150,430],TA_,[520,230]],DN=[[760,230],TB_,[1130,430]];

scene(6,'',TAGM,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);rr(560,430,160,110,12,{fill:'#1c2431',stroke:TEAL,lw:4,a,glow:TEAL});x.save();x.globalAlpha=a;x.strokeStyle=TEAL;x.lineWidth=4;x.beginPath();x.moveTo(560,430);x.lineTo(640,495);x.lineTo(720,430);x.stroke();x.restore();title('SMSの旅','1通のメッセージが、相手に届くまで',a,{y:220,size:84})},'cool');
cap(1,5.6,'電話番号だけで届く、短いメッセージ。そのしくみは、手紙の配達によく似ている。');ev(.6,'ding');

scene(13,'SMSとは ＝ 合図の道に相乗りする短い手紙',TAGM,(u,d,t)=>{bgPlant(t);const C=[['短い','1通は最大140バイト。全角なら70文字',TEAL],['番号だけで届く','アプリも、アドレスもいらない',GOLD],['通話の合図の道を使う','データ通信を切っていても届く',GREEN]];C.forEach((c,i)=>{const a=out(seg(u,.6+i*2.6,1.4+i*2.6)),px=60+i*395;card(px,190,365,280,c[2],a);big(c[0],px+182,280,c[0].length>6?26:44,c[2],a);txt(c[1],px+182,380,17,INK,{w:700,a})});
  txt('だから、クルマや機器への「合図」にも使われる',640,570,26,INK,{w:900,a:seg(u,9,9.8),glow:TEAL})},'cool');
cap(.5,6.6,'SMSは短い。1通は最大140バイト。そして、電話番号だけで届く。');cap(6.9,12.5,'通話の合図を運ぶ道に相乗りするので、データ通信を切っていても届く。だから機器への合図にも使われる。');for(let i=0;i<3;i++)ev(.6+i*2.6,'tick');ev(9,'ok');

scene(13,'送る ＝ まずセンターが預かる',TAGM,(u,d,t)=>{stg(t,{hl:{sc:u>3.6}});env(UP,seg(u,1,3.8),'宛先：電話番号',TEAL);const k=u-3.8;if(k>0&&k<1)ring(SC_[0],SC_[1],30+k*80,GOLD,1-k);env([...UP].reverse(),seg(u,5,7),'預かりました',GREEN);
  pill('相手に直接は送らない。まず預ける',640,110,GOLD,{a:seg(u,4.4,5),size:19});pill('「送信済み」は、センターが受け取ったという意味',640,620,TEAL,{a:seg(u,7.4,8),size:18})},'road');
cap(.5,6,'送ったSMSは、相手に直接は行かない。まず、SMSセンターが預かる。');cap(6.3,12.5,'画面に「送信済み」と出るのは、センターが受け取ったという意味だ。相手に届いたかどうかは、まだ別の話。');ev(1,'up');ev(3.8,'ding');ev(5,'dn');

scene(14,'探す ＝ 相手はいまどこにいるか',TAGM,(u,d,t)=>{stg(t,{hl:{sc:1,db:u>2.4&&u<8}});env([[640,275],[640,430]],seg(u,1,3.2),'この番号は、いまどこ？',GOLD);env([[640,430],[640,275]],seg(u,4.6,6.8),'この基地局の近く',BLUE);if(u>6.8){line(SC_[0]+120,SC_[1],TB_[0],TB_[1],GOLD,3,{glow:GOLD});ring(TB_[0],TB_[1],20+((t*.6)%1)*60,GOLD,(1-((t*.6)%1))*.7)}
  pill('クルマは動く。だから毎回、居場所を聞く',640,110,BLUE,{a:seg(u,8,8.6),size:19})},'road');
cap(.5,6.4,'センターは、加入者データベースに尋ねる。「この番号の人は、いまどこにいる？」');cap(6.7,13.5,'データベースは、最後に登録された場所を知っている。相手は動いているので、配達のたびに聞き直す。');ev(1,'up');ev(4.6,'dn');ev(6.8,'ok');

scene(13,'届ける ＝ 起こして、渡して、受領をもらう',TAGM,(u,d,t)=>{const got=u>6.6;stg(t,{hl:{sc:1},bOn:got&&u<10});if(u>1&&u<4)for(let i=0;i<3;i++){const k=((u-1)*.7+i/3)%1;ring(TB_[0],TB_[1],20+k*120,TEAL,(1-k)*.8)}pill('ページング',TB_[0],TB_[1]-40,TEAL,{a:win(u,1,4,.3),size:16});
  env(DN,seg(u,4,6.6),'',TEAL);if(got&&u<8)ring(B_[0],B_[1]+40,30+(u-6.6)*60,GOLD,1-(u-6.6)/1.4);env([...DN].reverse(),seg(u,7.4,9.4),'受け取りました',GREEN);banner('配達 完了',GREEN,win(u,9.6,12.4,.3),110,28)},'bright');
cap(.5,6.2,'相手の端末が眠っていたら、まずページングで起こす。それからSMSを渡す。');cap(6.5,12.5,'端末は「受け取りました」と返事をする。センターはそれを確かめて、配達完了とする。');ev(1,'ping');ev(2.2,'ping');ev(4,'whoosh');ev(6.6,'wake');ev(7.4,'dn');ev(9.6,'big');

scene(15,'届かないとき ＝ 預かって、待って、もう一度',TAGM,(u,d,t)=>{const off=u<8.4;stg(t,{hl:{sc:1},bA:off?.3:1,tbA:off?.4:1,bOn:u>11.4&&u<13.4});if(off)txt('圏外・電源オフ',B_[0],B_[1]-30,18,RED,{w:900});
  env(DN.slice(0,2),seg(u,1,3),'',TEAL);if(u>3&&u<4.4)txt('✕',TB_[0],TB_[1]-30,40,RED,{w:900});if(u>3.4&&u<11.4){rr(SC_[0]-20,SC_[1]-90,40,28,5,{fill:'#1c2431',stroke:GOLD,lw:2.5,glow:GOLD});pill('預かり中',SC_[0],SC_[1]-124,GOLD,{size:16})}
  if(u>8.4)env([[1130,430],TB_,[760,230]],seg(u,8.6,10.2),'戻りました',GREEN);env(DN,seg(u,10.4,11.4+1.6),'',TEAL);
  pill('有効期限のあいだは、センターが持ちつづける',640,620,GOLD,{a:win(u,4.4,8.2,.3),size:19});pill('電波が戻ったら、知らせが来て、すぐ再配達',640,620,GREEN,{a:seg(u,10.4,11),size:19})},'tense');
cap(.5,7.6,'相手が圏外や電源オフのとき、SMSは届かない。センターは捨てずに、預かったまま待つ。');cap(7.9,14.5,'相手の電波が戻ると、網からセンターに知らせが入る。センターは、すぐにもう一度届けにいく。');ev(1,'whoosh');ev(3,'no');ev(8.6,'dn');ev(10.4,'whoosh');ev(12,'ok');

scene(13,'国をまたぐ ＝ 聞く先は、いつもホームの網',TAGM,(u,d,t)=>{bgPlant(t);rr(40,150,560,400,22,{fill:'rgba(217,184,74,.05)',stroke:GOLD,lw:2.5,dash:[10,8]});txt('ホームの網（契約している事業者）',64,180,18,GOLD2,{al:'left',w:900});rr(680,150,560,400,22,{fill:'rgba(92,195,199,.05)',stroke:TEAL,lw:2.5,dash:[10,8]});txt('訪問先の網（外国の事業者）',704,180,18,TEAL,{al:'left',w:900});
  box(120,250,220,80,'SMSセンター',GOLD,{size:20});box(120,400,220,80,'加入者データベース',BLUE,{size:17});tower(900,500,170,'',{});ph(1080,440,GREEN,1,u>9&&u<11);txt('旅行中の相手',1080,512,16,INK,{w:900});
  env([[230,330],[230,400]],seg(u,1,2.6),'どこ？',GOLD);env([[230,400],[230,330]],seg(u,3,4.6),'いまは外国のこの網',BLUE);env([[340,290],[640,290],[900,330],[1060,400]],seg(u,5.4,9),'',TEAL);
  pill('事業者どうしをつなぐ中継網を通る',640,120,INK,{a:seg(u,6,6.6),size:17});pill('番号は変わらないので、送る側は何も意識しない',640,620,GOLD,{a:seg(u,9.4,10),size:19})},'road');
cap(.5,5.6,'相手が外国にいても、しくみは同じ。センターが尋ねる先は、いつも相手のホームの網だ。');cap(5.9,12.5,'ホームの網は、相手がいま外国のどの網にいるかを知っている。SMSは中継網を通って、そこへ届けられる。');ev(1,'up');ev(3,'dn');ev(5.4,'whoosh');ev(9,'wake');

scene(13,'運び方は、時代で変わる',TAGM,(u,d,t)=>{bgPlant(t);const R=[['3G・2G','通話の交換機が運ぶ',DIM],['4G（初期）','4Gにいながら、通話の交換機に頼む',TEAL],['4G・5G','IMSが、データの道で運ぶ',GOLD],['5G','5Gコアが、合図の道で運ぶ',GREEN]];R.forEach((r,i)=>{const a=out(seg(u,.6+i*1.8,1.3+i*1.8));card(160,130+i*110,960,90,r[2],a,0);txt(r[0],200,176+i*110,26,r[2],{al:'left',w:900,a});txt(r[1],460,176+i*110,21,INK,{al:'left',w:700,a})});
  txt('古い網が止まると、古い運び方も使えなくなる',640,610,24,INK,{w:900,a:seg(u,8.4,9.2),glow:RED})},'cool');
cap(.5,7,'SMSの運び方は、ひとつではない。網の世代ごとに、運ぶ係が変わってきた。');cap(7.3,12.5,'3Gのような古い網が止まると、それに頼っていた運び方も使えなくなる。機器の側で、新しい運び方への対応が要る。');for(let i=0;i<4;i++)ev(.6+i*1.8,'tick');ev(8.4,'no');

scene(12,'機器への合図として',TAGM,(u,d,t)=>{bgRoad(t*.2);const wk=seg(u,5,5.4);car(250,540,{lights:wk,a:.55+.45*wk});tower(610,540,248,'',{});box(900,330,280,90,'管理サーバー',TEAL,{ly:45});if(wk<1)zz(300,380,u);
  env([[900,375],[610,292],[262,384]],seg(u,1.6,5),'起きて',GOLD);if(wk>0){const r=seg(u,5,6.6);ring(254,478,30+r*150,GOLD,(1-r)*.9)}pill('起こす',400,220,GOLD,{a:seg(u,5.4,6),size:18});pill('設定を送る',640,180,TEAL,{a:seg(u,7,7.6),size:18});pill('人の目には見えないSMSもある',900,220,GREEN,{a:seg(u,8.6,9.2),size:18})},'road');
cap(.5,5.4,'クルマや機器の世界では、SMSは人に読ませるものではない。眠っている機器を起こす合図だ。');cap(5.7,11.5,'データ通信を止めて電池を守り、用があるときだけSMSで起こす。古くて地味な技術が、いまも最前線で働いている。');ev(1.6,'up');ev(5,'wake');ev(7,'tick');ev(8.6,'tick');

scene(14,'',TAGM,(u,d,t)=>{endcard(u,t,'預かって、探して、届ける。','SMSの旅：届かなければ、待って、もう一度')},'bright');
cap(.8,6.5,'短い1通の裏で、センターは相手を探し、届くまであきらめない。');ev(2,'big');
