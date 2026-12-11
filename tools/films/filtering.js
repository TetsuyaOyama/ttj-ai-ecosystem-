// フィルタリングの設計 — 接続元と接続先を、しぼる（路線6 データ通信とIP）
// 筋：1 台のクルマの通信が、いくつもの「関所」を通る・止められる。関所ごとに、見るものと持ち主がちがう。
const fiC='#6FC8F0';
const TAG=['FILTERING',fiC];
// ---- 台本内の小さな部品（fi 接頭辞）----
function fiNote(s,a=1){txt(s||'架空の 1 件の例',1244,702,14,DIM,{al:'right',w:700,a})}
function fiHead(s,sub,a=1){txt(s,640,50,28,INK,{w:900,a});if(sub)txt(sub,640,84,17,DIM,{w:700,a})}
// 関所の下の名札（2 行）
function fiLab(l1,l2,px,py,col,a=1){txt(l1,px,py,17,col,{w:800,a});if(l2)txt(l2,px,py+24,14,DIM,{w:600,a})}
function fiPk(x0,y0,x1,y1,p,col,lab){packet([[x0,y0],[x1,y1]],p,lab,col)}

// 1. 題 ----------------------------------------------------------------
scene(8,'',TAG,(u,d,t)=>{
  K.bg('grid',t);
  const a=seg(u,.4,1.4);
  title('フィルタリングの設計','接続元と接続先を、しぼる',a,{y:215,size:64,k:'関所を、どこに、どう置くか',kc:fiC});
  K.tcu(300,500,{s:1.1,a:seg(u,1,1.6),col:BLUE});
  K.firewall(640,500,{s:1.5,k:seg(u,1.2,3),t});
  K.cloud(980,500,{s:1.1,a:seg(u,1.4,2)});
  fiPk(350,500,930,500,seg(u,3.4,5.2),GREEN);
  fiPk(350,560,590,560,seg(u,5.6,6.8),RED);
  K.cross(590,560,22,RED,seg(u,6.8,7.3));
},'cool');
cap(.5,7.5,'クルマの通信に、関所を置く。どこに、どう置くかの話。');ev(.6,'ding');ev(4.2,'ok');ev(6.8,'no');

// 2. つかみ ------------------------------------------------------------
scene(13,'通る相手と、止める相手',TAG,(u,d,t)=>{
  K.bg('night',t,{dim:.2});
  K.tcu(160,360,{s:1.2,label:'クルマ',a:seg(u,.3,.9),col:BLUE});
  K.firewall(580,360,{s:1.4,k:seg(u,.8,2.4),t});
  K.server(1050,230,{s:1.1,label:'決めた相手',a:seg(u,1.2,1.8),t});
  K.cloud(1050,500,{s:1.1,label:'決めていない先',a:seg(u,1.4,2)});
  fiPk(220,330,1000,235,seg(u,3,5.2),GREEN,'');
  check(1050,330,34,GREEN,seg(u,5.2,5.8));
  fiPk(220,390,540,430,seg(u,6.4,7.8),RED);
  K.cross(545,432,26,RED,seg(u,7.8,8.4));
  K.burst(545,432,seg(u,7.8,8.6),RED);
  pill('通すのは、決めた相手だけ',640,640,fiC,{size:22,a:seg(u,9.6,10.4)});
  fiNote();
},'tense');
cap(.5,6,'クルマの通信は、どこへでも行けるわけではない。');
cap(6.4,12.6,'決めた相手には通し、決めていない先は、関所で止める。');
ev(2.4,'tick');ev(5.2,'ok');ev(7.8,'no');

// 3. 関所の置き場所 ------------------------------------------------------
scene(15,'関所は、道ばたに 6 つ',TAG,(u,d,t)=>{
  K.bg('grid',t);
  fiHead('関所の置き場所は、6 つ','出口に 1 つだけ、ではない');
  const G=[[270,'TCU の FW','host firewall'],[450,'加入制御','MNO'],[630,'P-GW/UPF','通信事業者 FW'],[810,'VPN・クラウド','経路の FW'],[990,'API GW','backend']];
  const Y=330,pts=[[110,Y],[1150,Y]];
  K.tcu(110,Y,{s:.95,label:'クルマ',a:seg(u,.3,.9),col:BLUE});
  K.server(1150,Y,{s:.9,label:'サーバー',a:seg(u,.5,1.1),t});
  line(160,Y,1100,Y,DIM,2,{dash:[8,6],a:.7});
  const pp=seg(u,3,11);
  G.forEach((g,i)=>{
    const ka=seg(u,1+i*.4,2.2+i*.4),hit=seg(u,3+i*1.5+.6,3+i*1.5+1.4);
    K.firewall(g[0],Y,{s:1,k:ka,t});
    fiLab(g[1],g[2],g[0],Y+96,fiC,ka);
    K.burst(g[0],Y,hit,GREEN,{r:50});
  });
  packet(pts,pp,'',GREEN);
  K.node(720,170,200,66,'DNS/FQDN',{icon:'globe',col:GOLD,sub:'名前で見る',a:seg(u,6,6.8)});
  K.link([[720,205],[720,290]],GOLD,{dim:1,k:seg(u,6.6,7.6),a:seg(u,6.6,7.2)});
  pill('見るものが、場所ごとにちがう',640,590,GOLD,{size:20,a:seg(u,11.5,12.3)});
  pill('置き場所は、表の 6 行',640,640,fiC,{size:18,a:seg(u,12.6,13.4)});
  fiNote('一列の並べ方は、模式の図');
},'cool');
cap(.5,6.4,'関所は、道の途中に何か所も置ける。クルマの中にも、サーバーの前にも。');
cap(6.8,13.6,'名前で見る関所もある。場所ごとに、見るものがちがう。');
for(let i=0;i<5;i++)ev(3.5+i*1.5,'tick');ev(7,'blip');

// 4. 表：何で判断するか --------------------------------------------------
scene(14,'場所ごとに、見る札がちがう',TAG,(u,d,t)=>{
  K.bg('paper',t);
  fiHead('置く場所と、何で判断するか','本文の表から');
  const T=K.table(110,120,{cols:[{label:'置く場所',w:360},{label:'何で判断するか',w:690}],
    rows:[['MNO 加入制御','IMSI/SUPI、APN/DNN、roaming、契約状態'],['P-GW/UPF、通信事業者 FW','UE IP、宛先 IP、protocol、port、方向、state'],['VPN/専用接続・クラウド FW','接続経路、プレフィックス、セキュリティグループ'],['DNS/FQDN 制御','問い合わせ名、解決結果と TTL'],['TCU host firewall','プロセス、interface、宛先、状態'],['API Gateway / backend','mTLS、token、tenant、VIN、scope、操作条件']],
    k:seg(u,.8,6)*6,rowH:58,size:20,col:fiC,hl:u>7?[[Math.min(5,Math.floor((u-7)/1.2)),-1,GOLD]]:[]});
  pill('回線の許可、IP の許可、アプリの権限は、別の門',640,600,GOLD,{size:21,a:seg(u,9,9.8)});
  pill('だから、全部をつなげて設計する',640,648,fiC,{size:19,a:seg(u,10.6,11.4)});
},'cool');
cap(.5,7,'置く場所ごとに、判断に使う札がちがう。');
cap(7.4,13.4,'回線の許可、IP の許可、アプリの権限。三つは別の門だ。');
for(let i=0;i<6;i++)ev(1.2+i*.85,'tick');

// 5. P-GW/UPF の関所：通る・止まる ----------------------------------------
scene(15,'関所の中身：通る、止まる',TAG,(u,d,t)=>{
  K.bg('grid',t);
  const ZOOM=[640,360,1],ON=[600,380,1.3];
  const k=seg(u,.6,1.8)-seg(u,4.6,5.8);
  K.camTo(k,ZOOM,ON,()=>{
    K.tcu(140,380,{s:1,label:'クルマ',col:BLUE});
    K.firewall(600,380,{s:1.3,k:1,t});
    txt('P-GW/UPF の関所',600,490,17,fiC,{w:800});
    K.server(1080,250,{s:1,label:'許可した先',t});
    K.cloud(1080,520,{s:1,label:'外の相手'});
  });
  fiHead('P-GW/UPF の関所');
  ['UE IP','宛先 IP','protocol','port','方向','state'].forEach((s,i)=>pill(s,265+i*150,130,fiC,{size:17,a:seg(u,2+i*.35,2.6+i*.35)}));
  // 通る
  fiPk(190,380,1030,265,seg(u,6,8),GREEN,'許可した先へ');
  check(1080,335,32,GREEN,seg(u,8,8.6));
  // 止まる
  fiPk(1030,500,680,420,seg(u,8.8,10.2),RED,'不要な新規着信');
  K.cross(660,425,26,RED,seg(u,10.2,10.8));
  K.burst(660,425,seg(u,10.2,11),RED);
  // できないこと
  fiPk(190,360,520,360,seg(u,11.2,12.4),BLUE,'');
  pill('この関所だけでは、TLS の中身の安全は保証できない',640,640,GOLD,{size:20,a:seg(u,12.6,13.4)});
},'tense');
cap(.5,5.8,'ここは、P-GW/UPF の関所。宛先、port、方向、状態を見る。');
cap(6.2,11.2,'許可した先へは通す。不要な外からの新規着信は、止める。');
cap(11.6,14.6,'中身の安全は、ここだけでは守れない。');
ev(2.2,'tick');ev(6.4,'ok');ev(10.2,'no');ev(12,'blip');

// 6. NAT をまたぐと、見える接続元が変わる -----------------------------------
scene(13,'NAT をまたぐと、接続元が変わる',TAG,(u,d,t)=>{
  K.bg('room',t,{dim:.3});
  fiHead('NAT をまたぐと、見える接続元が変わる');
  K.tcu(150,300,{s:1.1,label:'クルマ',a:seg(u,.3,.9),col:BLUE});
  pill('IMSI',150,430,GOLD,{size:17,a:seg(u,.8,1.4)});
  pill('私用の UE IP',150,476,TEAL,{size:17,a:seg(u,1,1.6)});
  K.router(560,300,{s:1.1,label:'NAT の出口',a:seg(u,.6,1.2),t});
  K.server(1050,300,{s:1.1,label:'サーバー',a:seg(u,.8,1.4),t});
  const p=seg(u,2.4,6),lab=p<.46?'私用の UE IP':'出口 IP と port';
  fiPk(210,300,990,300,p,p<.46?TEAL:GREEN,lab);
  const q=seg(u,6.4,7.2);
  rr(840,400,400,150,14,{fill:'rgba(8,16,30,.94)',stroke:GREEN,lw:2.5,a:q});
  txt('サーバーに見えるもの',1040,430,17,GREEN,{w:800,a:q});
  txt('出口 IP と port',1040,464,19,INK,{w:700,a:q});
  txt('通常は見えないもの',1040,500,17,RED,{w:800,a:seg(u,7.4,8)});
  txt('IMSI、私用の UE IP',1040,530,19,INK,{w:700,a:seg(u,7.4,8)});
  K.cross(900,532,16,RED,seg(u,8,8.6));
  pill('出口 IP の許可は、入口の条件に使う',640,620,GOLD,{size:20,a:seg(u,9.2,10)});
  pill('個々の車両は、デバイス証明書などで認証する',640,668,fiC,{size:20,a:seg(u,10.2,11)});
},'cool');
cap(.5,6.4,'NAT をまたぐと、見える接続元は、ふつう出口 IP と port になる。');
cap(6.8,12.8,'車両の IMSI は、ふつう届かない。車両は、証明書などで確かめる。');
ev(2.6,'tick');ev(5,'blip');ev(7,'ok');ev(8,'no');

// 7. 最小の通信許可表 ----------------------------------------------------
scene(15,'通してよい相手の表',TAG,(u,d,t)=>{
  K.bg('paper',t);
  fiHead('最小の通信許可表','目的ごとに、方向・先・条件を書く');
  const T=K.table(80,125,{cols:[{label:'目的',w:170},{label:'接続の方向・先',w:430},{label:'認証・条件',w:490}],
    rows:[['テレメトリ','TCU → 合意した MQTT/TLS endpoint','端末別証明書、topic 単位認可、QoS・再送条件'],['OTA','TCU → 配信 CDN・更新 metadata','HTTPS＋成果物署名、許可 URL、サイズ上限'],['時刻・DNS','TCU → 合意した時刻源・resolver','到達性、時刻の妥当性検証、代替手段'],['運用管理','管理者 → bastion → 許可対象','MFA、期限付き権限、作業記録'],['車両遠隔操作','TCU が確立した経路上の backend 通知','操作 ID・期限・署名／認証、走行状態等の安全条件']],
    k:seg(u,.8,8)*5,rowH:66,size:19,col:fiC,hl:u>8.4?[[Math.min(4,Math.floor((u-8.4)/1.1)),-1,GOLD]]:[]});
  K.tcu(150,590,{s:.8,label:'クルマ',a:seg(u,9,9.6),col:BLUE});
  const hr=Math.min(4,Math.floor((u-8.4)/1.1));
  if(u>8.4)fiPk(210,590,1000,590,((u-8.4)/1.1)%1,GREEN,'');
  pill('目的ごとに、必要な通信だけを書き出す',700,620,GOLD,{size:19,a:seg(u,11.5,12.3)});
  fiNote('表の項目は、本文の最小の例');
},'cool');
cap(.5,7,'通してよい相手は、目的ごとに表にする。方向と先と、条件を書く。');
cap(7.4,14.6,'相手を決めるだけでなく、どんな認証や条件で通すかまで書く。');
for(let i=0;i<5;i++)ev(1.4+i*1.5,'tick');

// 8. 四つの門が全部そろうと通る -------------------------------------------
const fiGates=[[330,'① 回線','APN/DNN の加入'],[540,'② 通り道','IP・port・方向・復路'],[750,'③ 端末','mTLS 等で認証'],[960,'④ 操作','VIN・操作を認可']];
function fiRow(u,t,Y,state,a=1){
  K.tcu(110,Y,{s:.9,label:'クルマ',a,col:BLUE});
  K.server(1170,Y,{s:.8,label:'サーバー',a,t});
  line(160,Y,1120,Y,DIM,2,{dash:[8,6],a:.6*a});
  fiGates.forEach((g,i)=>{
    const st=state[i];
    K.firewall(g[0],Y,{s:.7,k:1,t,a:a*(st==='idle'?.55:1)});
    fiLab(g[1],g[2],g[0],Y+78,st==='stop'?RED:fiC,a);
    if(st==='ok')check(g[0],Y-56,26,GREEN);
    if(st==='stop')K.cross(g[0],Y-56,22,RED);
  });
}
scene(12,'四つの門、全部で通る',TAG,(u,d,t)=>{
  K.bg('grid',t);
  fiHead('通るには、四つの門がそろう','回線の許可、IP の許可、端末の確認、操作の認可');
  const Y=330,p=seg(u,1.4,8);
  const st=fiGates.map((g,i)=>p>(g[0]-110)/1060+.02?'ok':'idle');
  fiRow(u,t,Y,st);
  packet([[110,Y],[1170,Y]],p,'',GREEN);
  K.stamp('通れた',640,500,GREEN,seg(u,8.4,9),{size:34,fade:seg(u,11,11.8)});
  pill('単純化した、正常の例',640,590,GOLD,{size:20,a:seg(u,9.4,10.2)});
  pill('実際は、車両の状態・期限・重複排除・アプリ ACK も確かめる',640,640,fiC,{size:18,a:seg(u,10.2,11)});
  fiNote();
},'cool');
cap(.5,6.4,'通るには、四つの門がそろう。回線、通り道、端末、操作。');
cap(6.8,11.8,'どれか一つでも欠けると、そこで止まる。');
ev(2.2,'ok');ev(4,'ok');ev(5.8,'ok');ev(7.6,'ok');ev(8.5,'big');

// 9. 止まる門ごとに、頼む先がちがう ---------------------------------------
const fiWho=[['回線の加入（APN/DNN）で止まる','MNO の加入・APN/DNN の担当へ','IP の FW を開けても、回線の加入は有効にならない'],['IP・port・方向・復路で止まる','ネットワーク担当へ','必要な往復の経路と通信だけを許可する。IPv6 も確認'],['端末の認証（mTLS 等）で止まる','TCU・PKI の担当へ','正しい鍵・証明書と、信頼関係を確認する'],['VIN・操作の認可で止まる','OEM の認可担当へ','正規の端末でも、別の車両や権限外の操作は許可しない']];
scene(16,'止まった門で、頼む先が決まる',TAG,(u,d,t)=>{
  K.bg('night',t,{dim:.3});
  fiHead('止まった門で、頼む先が決まる');
  const Y=210,R=3.3,k0=1;
  const ri=Math.max(0,Math.min(3,Math.floor((u-k0)/R))),lu=u-k0-ri*R;
  const st=fiGates.map((g,i)=>i<ri?'ok':i===ri?(lu>1.4?'stop':'idle'):'idle');
  const fin=u>k0+4*R;
  fiRow(u,t,Y,fin?['stop','stop','stop','stop'].map(()=>'idle'):st);
  if(!fin){
    const gx=fiGates[ri][0];
    fiPk(110,Y,gx-52,Y,seg(lu,.2,1.4),RED,'');
    if(lu>1.4){K.burst(gx,Y,seg(lu,1.4,2.1),RED,{r:50})}
    const w=fiWho[ri],a=seg(lu,1.5,2.1)*(1-seg(lu,R-.4,R-.05));
    rr(180,370,920,210,16,{fill:'rgba(8,16,30,.94)',stroke:RED,lw:2.5,a});
    txt(w[0],640,410,22,RED,{w:900,a});
    txt('依頼先',250,468,16,DIM,{w:700,a});
    txt(w[1],640,468,26,GOLD,{w:900,a});
    txt(w[2],640,530,19,INK,{w:700,a});
  }
  pill('IP の許可は、本人確認の代わりにならない',640,420,GOLD,{size:23,a:seg(u,k0+4*R+.1,k0+4*R+.9)});
  pill('閉域の接続でも、アプリの権限確認は残す',640,480,fiC,{size:21,a:seg(u,k0+4*R+1,k0+4*R+1.8)});
  fiNote('止まる門は、架空の例');
},'tense');
cap(.5,5.8,'止まった門で、頼む先が決まる。回線なら、MNO の担当へ。');
cap(6.2,10.8,'通り道ならネットワーク、端末なら TCU・PKI の担当。');
cap(11.2,15.8,'IP が通っても、本人確認の代わりにはならない。');
for(let i=0;i<4;i++){ev(2.4+i*3.3,'no')}

// 10. 落とし穴：ゆるすぎ・しぼりすぎ（IPv6）--------------------------------
scene(14,'落とし穴：IPv6 の抜けと、しぼりすぎ',TAG,(u,d,t)=>{
  K.bg('grid',t);
  fiHead('落とし穴：IPv4 だけで決めない');
  const Y4=230,Y6=440;
  K.tcu(110,(Y4+Y6)/2,{s:.9,label:'クルマ',a:seg(u,.2,.8),col:BLUE});
  K.cloud(1170,(Y4+Y6)/2,{s:.9,label:'外の先',a:seg(u,.4,1)});
  pill('IPv4',230,Y4-46,fiC,{size:18,a:seg(u,.6,1.2)});pill('IPv6',230,Y6-46,fiC,{size:18,a:seg(u,.6,1.2)});
  line(190,Y4,1120,Y4,DIM,2,{dash:[8,6],a:.6});line(190,Y6,1120,Y6,DIM,2,{dash:[8,6],a:.6});
  K.firewall(640,Y4,{s:.9,k:seg(u,.8,2),t});
  txt('IPv4 だけの deny',640,Y4+80,17,fiC,{w:800,a:seg(u,1.6,2.2)});
  // 前半：IPv4 は止まり、IPv6 は抜ける
  fiPk(240,Y4,580,Y4,seg(u,2.4,3.6),RED,'');K.cross(585,Y4,22,RED,seg(u,3.6,4.2));
  fiPk(240,Y6,1100,Y6,seg(u,3.2,5.4),RED,'');
  pill('ゆるすぎ：IPv6 が抜ける',640,Y6+78,RED,{size:21,a:seg(u,5.4,6.1)*(1-seg(u,7,7.6))});
  // 後半：IPv6 の ICMP を一律に遮断
  const b=seg(u,7.4,8.6);
  K.firewall(640,Y6,{s:.9,k:b,t,a:b});
  fiPk(240,Y6+30,580,Y6+30,seg(u,8.8,9.8),GOLD,'ICMP');K.cross(585,Y6+30,22,RED,seg(u,9.8,10.4));
  if(b>0)pill('しぼりすぎ：ICMP を一律に遮断',640,Y6+112,RED,{size:19,a:seg(u,9.6,10.3)});
  txt('近隣探索と Path MTU Discovery に、影響し得る',640,600,19,INK,{w:700,a:seg(u,10.4,11.1)});
  pill('必要な制御通信を残した、許可の方針を決める',640,650,GOLD,{size:20,a:seg(u,11.4,12.2)});
},'tense');
cap(.5,6.8,'IPv4 だけの deny では、IPv6 が抜ける。ゆるすぎの例だ。');
cap(7.2,12,'IPv6 の ICMP を一律に止めると、必要な通信に影響し得る。');
ev(3.6,'no');ev(5.4,'alarm');ev(8.6,'tick');ev(9.8,'no');

// 11. 落とし穴：IP の一覧だけでは止まる -------------------------------------
scene(13,'落とし穴：宛先 IP の一覧だけ',TAG,(u,d,t)=>{
  K.bg('paper',t);
  fiHead('落とし穴：宛先 IP の一覧だけで決める');
  K.table(60,130,{cols:[{label:'通す宛先',w:230},{label:'登録した IP',w:220,al:'c'}],
    rows:[['OTA の配信先','IP-A'],['証明書の失効確認','IP-B']],
    k:seg(u,.6,1.8)*2,rowH:56,size:20,col:fiC,strike:[0,1],sk:seg(u,6,6.8)});
  txt('架空の例',280,300,15,DIM,{w:600,a:seg(u,1.8,2.4)});
  K.tcu(130,540,{s:.9,label:'クルマ',a:seg(u,.4,1),col:BLUE});
  K.firewall(560,540,{s:.9,k:seg(u,.6,1.8),t});
  const mv=seg(u,3.6,5);
  const cy=250+mv*180;
  K.link([[610,540],[1000,cy+40]],DIM,{dim:1,a:seg(u,.8,1.4)});
  K.cloud(1030,cy,{s:1.1,label:mv<.5?'配信元':'配信元（IP が変わった）',a:seg(u,.8,1.4)});
  pill('CDN・フェイルオーバー・IPv6 導入で IP が変わる',860,160,GOLD,{size:19,a:seg(u,3.2,4)});
  fiPk(180,540,500,540,seg(u,5.4,6.4),RED,'');
  K.cross(505,540,24,RED,seg(u,6.4,7));
  K.burst(505,540,seg(u,6.4,7.2),RED);
  K.stamp('止まる',1000,540,RED,seg(u,7.2,7.8),{size:34,fade:seg(u,10.4,11)});
  txt('OTA も、証明書の失効確認も',800,610,20,INK,{w:700,a:seg(u,7.8,8.5)});
  pill('静的な一覧は、変わる宛先に追いつけない',640,665,GOLD,{size:20,a:seg(u,9.2,10)});
},'tense');
cap(.5,6.4,'宛先 IP の一覧だけで通すと、配信元の IP が変わったとき困る。');
cap(6.8,12.6,'OTA も、証明書の失効確認も、止まってしまう。');
ev(4.4,'blip');ev(6.4,'no');ev(7.3,'alarm');

// 12. 名前で許可するなら、DNS と更新も設計する --------------------------------
scene(15,'名前で許可するなら',TAG,(u,d,t)=>{
  K.bg('grid',t);
  fiHead('名前（FQDN）で許可するなら','DNS と更新も、いっしょに設計する');
  K.steps(640,200,1100,[{label:'名前で許可',sub:'FQDN'},{label:'DNS で解決',sub:'TTL'},{label:'FW が追従',sub:'更新'}],seg(u,.8,4.5)*3,{t});
  K.checklist(70,330,520,['更新の間隔','キャッシュ','ワイルドカード','CNAME','失敗したときの挙動'],seg(u,5,10)*5,{rowH:54,col:fiC});
  txt('確認すること',330,300,19,fiC,{w:800,a:seg(u,4.6,5.2)});
  K.warn(720,400,{s:.7,a:seg(u,10.2,10.8)});
  txt('別の resolver や IP 直指定は、',930,380,19,INK,{w:700,a:seg(u,10.6,11.2)});
  txt('自動では防げない。製品の方式しだい',930,412,19,INK,{w:700,a:seg(u,10.6,11.2)});
  txt('SNI の観測も、いつも見えるとは限らない',930,500,19,INK,{w:700,a:seg(u,11.8,12.4)});
  txt('（TLS の方式や ECH 等しだい）',930,532,17,DIM,{w:600,a:seg(u,11.8,12.4)});
  fiNote('3 つの工程は、簡略の図');
},'cool');
cap(.5,6.4,'名前で許可するなら、DNS と更新のしくみも、設計に入れる。');
cap(6.8,13,'更新の間隔、キャッシュ、CNAME、失敗したときの挙動を確かめる。');
for(let i=0;i<5;i++)ev(5.4+i*1,'tick');ev(10.4,'blip');

// 13. まとめ ------------------------------------------------------------
scene(9,'',TAG,(u,d,t)=>{
  K.bg('grid',t);
  K.recap(u,['関所は何か所にも置ける。見る札は場所ごとにちがう','回線、IP、アプリの権限は、別の門','IPv6 と、変わる宛先の名前まで設計する','IP の許可は、本人確認の代わりにならない'],{col:fiC});
},'bright');
cap(.5,8.5,'場所ごとに見るものがちがう。三つの門を、つなげて設計する。');

// 14. しめ --------------------------------------------------------------
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'どこで、何を見て、しぼるか','フィルタリングの設計'),'bright');
cap(.5,7.5,'関所は、一つでは足りない。場所ごとに、見るものを決める。');
cap(8,13.5,'三つの門を、つなげて設計しよう。');ev(.6,'ding');
