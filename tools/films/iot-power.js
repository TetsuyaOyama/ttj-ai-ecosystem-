const TAGI=['IOT POWER SAVING',GREEN];
function ipDev(px,py,s,col,a=1,lvl=1){rr(px-s*.5,py-s*.35,s,s*.7,s*.1,{fill:'rgba(8,16,30,.95)',stroke:col,lw:3,a});line(px,py-s*.35,px,py-s*.55,col,3,{a});circ(px,py-s*.58,s*.05,col,{a});rr(px-s*.3,py-s*.1,s*.6,s*.22,3,{stroke:col,lw:2,a});rr(px-s*.27,py-s*.07,s*.54*lvl,s*.16,2,{fill:col,a});rr(px+s*.3,py-s*.03,s*.05,s*.1,1,{fill:col,a})}
function ipNode(px,py,w,h,label,col,a=1,o={}){rr(px-w/2,py-h/2,w,h,12,{fill:'rgba(8,16,30,.95)',stroke:col,lw:3,a,glow:o.glow?col:null});txt(label,px,py-(o.sub?12:0),o.size||20,INK,{w:900,a});if(o.sub)txt(o.sub,px,py+16,o.ss||14,DIM,{w:700,a})}
function ipBar(x0,x1,y,h,col,a=1,fill=.9){rr(x0,y,x1-x0,h,4,{fill:col,a:a*fill})}
function ipClip(x0,x1){x.save();x.beginPath();x.rect(x0,0,Math.max(0,x1-x0),H);x.clip()}

scene(6,'',TAGI,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);[['メーター',330],['センサー',640],['車載機器',950]].forEach((m,i)=>{const b=seg(u,1+i*.3,1.6+i*.3),lv=.9-.12*Math.sin(t*.8+i);ipDev(m[1],500,96,i===1?TEAL:GREEN,b,lv);txt(m[0],m[1],572,18,INK,{w:900,a:b});zz(m[1]+40,470,u+i,b)});title('IoTの省電力','眠る時間を、網と約束する',a,{y:190,size:84})},'deep');
cap(1,5.6,'電池で何年も動く小さな端末。その電池を守るために、網と「眠る時間」を約束する。');ev(.6,'ding');

scene(12,'IoTの無線 ＝ ねらいのちがう2つの方式',TAGI,(u,d,t)=>{bgPlant(t);pill('少量のデータを、ときどき、低消費電力で。数は非常に多い',640,118,GREEN,{a:seg(u,.4,1),size:19});
  const C=[['LTE-M（eMTC）',TEAL,60,[['帯域','LTE の帯域内（狭帯域の部分を使う）'],['速度・遅延','NB-IoT より高速、低遅延'],['移動・音声','ハンドオーバーに対応。VoLTE も可能'],['適した用途','トラッカー、ウェアラブル、車載、音声が要る機器']]],['NB-IoT',GOLD,660,[['帯域','180 kHz の狭帯域'],['速度・遅延','低速、遅延は大きめ'],['移動・音声','移動は限定的（再選択が中心）。音声は想定しない'],['適した用途','検針、センサーなど、固定・低頻度・低速']]]];
  C.forEach((c,i)=>{const a=out(seg(u,1+i*.4,1.7+i*.4));card(c[2],160,560,380,c[1],a,0);txt(c[0],c[2]+30,200,28,c[1],{al:'left',w:900,a});
    if(i===0){const q=Math.sin(t*1.1)*.5+.5;line(c[2]+380,200,c[2]+520,200,DIM,2,{a,dash:[4,8]});circ(c[2]+380+q*140,200,9,c[1],{glow:c[1],a})}
    else{rr(c[2]+430,184,60,32,6,{fill:'rgba(8,16,30,.95)',stroke:c[1],lw:2.5,a});txt('0042',c[2]+460,200,14,c[1],{w:900,a});ring(c[2]+460,200,18+((t*.8)%1)*20,c[1],a*(1-((t*.8)%1)),2.5)}
    c[3].forEach((r,k)=>{const b=seg(u,2.4+k*1.5+i*.3,3+k*1.5+i*.3);txt(r[0],c[2]+30,246+k*72,15,DIM,{al:'left',w:700,a:b});txt(r[1],c[2]+30,274+k*72,19,INK,{al:'left',w:900,a:b})})});
  pill('コアの視点では、無線の違いより「使い方への配慮」が主題',640,596,GREEN,{a:seg(u,9,9.6),size:19});txt('メーターの表示は説明用のイメージ',1244,692,14,DIM,{al:'right',w:700})},'cool');
cap(.5,6.4,'IoTの無線は2つある。LTE-Mは、動く物や音声にも向く。NB-IoTは、固定で低速の検針などに向く。');cap(6.7,11.5,'コアから見れば、無線の違いより、省電力・少量・大量接続という使い方への配慮が主題だ。');for(let i=0;i<4;i++)ev(2.4+i*1.5,'tick');

scene(16,'網から「呼べる時間」をタイムラインで見る',TAGI,(u,d,t)=>{bgPlant(t);
  rr(330,96,26,18,3,{fill:GREEN,a:.85});txt('呼べる（ページングを聞いている）',366,105,15,INK,{al:'left',w:700});rr(660,96,26,18,3,{fill:'#4a5568'});txt('呼べない（眠っている）',696,105,15,INK,{al:'left',w:700});rr(900,96,26,18,3,{fill:BLUE,a:.9});txt('RRC 接続（送受信中）',936,105,15,INK,{al:'left',w:700});
  const X0=320,X1=1230,cur=X0+(X1-X0)*seg(u,1.2,8);
  const R=[[193,'通常の DRX',['数百ミリ秒〜2.56 秒ごとに'],DIM],[340,'eDRX',['サイクルを長くする'],TEAL],[535,'PSM',['受信を完全に止める'],GOLD]];
  R.forEach((r,i)=>{const a=seg(u,.4+i*.5,1+i*.5);txt(r[1],40,r[0]-8,26,r[3]===DIM?INK:r[3],{al:'left',w:900,a});txt(r[2][0],40,r[0]+24,14,DIM,{al:'left',w:700,a})});
  ipClip(X0,cur);
  ipBar(X0,X1,175,36,'#4a5568');for(let k=0;k<53;k++)ipBar(X0+k*17+4,X0+k*17+11,175,36,GREEN);
  ipBar(X0,X1,322,36,'#4a5568');[400,640,880,1120].forEach(p=>ipBar(p,p+36,322,36,GREEN));
  ipBar(X0,X1,517,36,'#4a5568');ipBar(330,360,517,36,BLUE);ipBar(360,440,517,36,GREEN);ipBar(690,720,517,36,BLUE);ipBar(720,800,517,36,GREEN);ipBar(1050,1080,517,36,BLUE);ipBar(1080,1160,517,36,GREEN);
  x.restore();
  if(u>1.2&&u<8.2)line(cur,150,cur,570,GOLD,2,{a:.8,glow:GOLD});
  txt('短い間隔で聞くので、すぐ届く。そのぶん電力を使う。',X0,236,16,INK,{al:'left',w:700,a:seg(u,3,3.6)});
  [418,658,898,1138].forEach((p,k)=>txt('PTW',p,378,15,GREEN,{w:900,a:seg(u,3+k*.8,3.6+k*.8)}));
  const ca=seg(u,5.4,6);arrow(418,405,658,405,TEAL,{a:ca,lw:2.5});arrow(658,405,418,405,TEAL,{a:ca,lw:2.5});txt('eDRX サイクル（数秒〜約 44 分／約 3 時間）',538,430,15,TEAL,{w:700,a:ca});
  txt('送信',345,497,14,BLUE,{w:900,a:seg(u,5,5.6)});txt('TAU',705,497,14,BLUE,{w:900,a:seg(u,5.8,6.4)});[400,760,1120].forEach((p,k)=>txt('T3324',p,574,14,GREEN,{w:900,a:seg(u,5+k*.8,5.6+k*.8)}));
  txt('PSM（EMM-REGISTERED のまま、ページングに応答しない）',X0,600,16,INK,{al:'left',w:700,a:seg(u,6.4,7)});txt('T3412（拡張値）で周期が決まる',X0,626,15,DIM,{al:'left',w:700,a:seg(u,7,7.6)});
  const m1=seg(u,8.6,9.2);if(m1>0){arrow(520,290,520,320,RED,{a:m1,lw:3});txt('下りデータの到着',520,278,15,RED,{w:900,a:m1});txt('→ 次の PTW まで待つ',720,300,15,RED,{al:'left',w:900,a:seg(u,9.6,10.2)})}
  const m2=seg(u,11,11.6);if(m2>0){arrow(560,480,560,515,RED,{a:m2,lw:3});txt('下りデータの到着 → 呼べない',560,468,15,RED,{w:900,a:m2});txt('端末が次に起きる（T3412 満了の TAU など）まで待つ',X0+470,626,15,RED,{al:'left',w:900,a:seg(u,12,12.6)})}
  pill('データを送るのが端末側なら、PSM 中でも起きて送れる（上りは自由、下りは待つ）',640,676,GOLD,{a:seg(u,13.4,14),size:17});txt('時間の目盛りは正確ではありません',1244,706,13,DIM,{al:'right',w:700})},'road');
cap(.5,7.6,'緑が、網から呼べる時間。灰色は眠っている時間。通常は短い間隔で聞くので、すぐ届くが電力を使う。');cap(7.9,12.5,'eDRXは、聞く窓を間引く。PSMは、受信を止める。そのあいだにデータが来ると、待たされる。');cap(12.8,15.5,'逆に、端末から送るのは自由。上りは自由、下りは待つ。');ev(1.2,'tick');ev(8.6,'no');ev(11,'no');ev(13.4,'ok');

scene(12,'データが来たのに、端末は眠っている',TAGI,(u,d,t)=>{bgPlant(t);
  const N=[[170,'S-GW','中継の装置',BLUE],[640,'MME','登録の係',GOLD],[1110,'端末','眠っている',TEAL]];N.forEach((n,i)=>ipNode(n[0],200,200,100,n[1],n[3],seg(u,.3+i*.3,.9+i*.3),{sub:n[2],glow:i===2&&u>5.5}));
  ipDev(1110,150,46,TEAL,seg(u,.6,1.2),.7);zz(1130,145,u,seg(u,.6,1.2));
  line(270,200,540,200,DIM,2,{dash:[4,8]});line(740,200,1010,200,DIM,2,{dash:[4,8]});
  if(u>1.4)txt('下りデータが届いた',170,300,17,RED,{w:900,a:seg(u,1.4,2)});
  if(u>2&&u<4.2)packet([[270,200],[540,200]],seg(u,2,4.2),'Downlink Data Notification',BLUE,{size:15});
  if(u>4.8&&u<6.6)packet([[740,200],[1010,200]],seg(u,4.8,6.6),'ページング',GOLD,{size:15});
  if(u>6.6){txt('✕',875,200,46,RED,{w:900,a:seg(u,6.6,7)});txt('呼べない',875,246,17,RED,{w:900,a:seg(u,6.6,7)})}
  if(u>7.2&&u<9.2)packet([[540,200],[270,200]],seg(u,7.2,9.2),'その旨を返す',RED,{size:15});
  txt('S-GW のバッファの扱いを調整',170,330,16,BLUE,{w:900,a:seg(u,9.2,9.8)});
  const C=[['eDRX の睡眠中',['MME は、PTW に合わせてページングを送る','睡眠中は、次の PTW まで待つ'],TEAL,2.4],['PSM 中',['端末が次に起きるまで待つ','（T3412 満了の TAU など）'],GOLD,3.4]];
  C.forEach((c,i)=>{const a=seg(u,c[3],c[3]+.6);card(100+i*600,400,480,150,c[2],a,0);txt(c[0],130+i*600,440,24,c[2],{al:'left',w:900,a});txt(c[1][0],130+i*600,486,17,INK,{al:'left',w:700,a});txt(c[1][1],130+i*600,516,17,INK,{al:'left',w:700,a})});
  pill('端末から送るなら、PSM 中でも起きて送れる。待たされるのは下りだけ',640,630,GREEN,{a:seg(u,10,10.6),size:18})},'tense');
cap(.5,7,'中継の装置に、下りのデータが届く。登録の係に知らせるが、端末は眠っていて、呼び出しは届かない。');cap(7.3,11.5,'係は、その旨を中継の装置に返す。データは、端末が起きるまで待つことになる。');ev(2,'whoosh');ev(4.8,'whoosh');ev(6.6,'no');ev(7.2,'tick');

scene(13,'眠る時間は、端末が頼み、網が決める',TAGI,(u,d,t)=>{bgPlant(t);ipNode(170,190,240,110,'端末',TEAL,seg(u,.3,.9),{sub:'要求を出す'});ipNode(1110,190,240,110,'MME',GOLD,seg(u,.3,.9),{sub:'値を確定する'});
  arrow(300,160,980,160,TEAL,{a:seg(u,1,1.6),lw:3});txt('Attach／TAU Request',640,118,18,TEAL,{w:900,a:seg(u,1,1.6)});txt('T3324 と T3412 の拡張値（PSM）／ eDRX のサイクルと PTW',640,138,15,INK,{w:700,a:seg(u,1.6,2.2)});
  arrow(980,225,300,225,GOLD,{a:seg(u,4.4,5),lw:3});txt('Accept：確定した値を返す（網が要求を変えることがある）',640,252,16,GOLD,{w:700,a:seg(u,4.4,5)});
  if(u>1.6&&u<4)packet([[300,160],[980,160]],seg(u,1.6,4),'',TEAL);if(u>5&&u<7)packet([[980,225],[300,225]],seg(u,5,7),'',GOLD);
  txt('最大値の目安',640,318,22,GREEN,{w:900,a:seg(u,6.6,7.2)});
  const V=[['PSM：T3324（Active Time）',['最大 186 分'],TEAL],['PSM：T3412 の拡張値',['最大およそ 413 日'],TEAL],['eDRX サイクル',['LTE-M：約 43.7 分（2621.44 秒）','NB-IoT：約 2.9 時間（10485.76 秒）'],GOLD],['PTW（聞く時間）',['LTE-M：1.28 秒刻みで最大 20.48 秒','NB-IoT：2.56 秒刻みで最大 40.96 秒'],GOLD]];
  V.forEach((v,i)=>{const a=seg(u,7+i*.8,7.6+i*.8),px=60+(i%2)*600,py=350+Math.floor(i/2)*135;card(px,py,560,115,v[2],a,0);txt(v[0],px+24,py+30,21,v[2],{al:'left',w:900,a});v[1].forEach((s,k)=>txt(s,px+24,py+66+k*26,17,INK,{al:'left',w:700,a}))});
  pill('PTW とサイクルは別。待ち時間の最大はサイクル、聞く時間が PTW',640,650,GREEN,{a:seg(u,11,11.6),size:18})},'cool');
cap(.5,6.8,'端末は、登録のときに、眠る時間を頼む。網は、確定した値を返す。網が、頼みを変えることもある。');cap(7.1,12.5,'値の最大の目安がこれだ。待ち時間の最大はサイクルで、聞く時間がPTW。この2つは別物である。');ev(1.6,'whoosh');ev(5,'whoosh');for(let i=0;i<4;i++)ev(7+i*.8,'tick');

scene(11,'眠りすぎると、網は忘れる',TAGI,(u,d,t)=>{bgPlant(t);
  const B=[['T3412（拡張値）','周期を決める',TEAL],['Mobile Reachable Timer','既定は T3412 より 4 分長い',GOLD],['Implicit Detach タイマー','上のタイマーが満了すると始まる',BLUE],['暗黙の Detach','それも満了すると',RED]];
  B.forEach((b,i)=>{const a=out(seg(u,.4+i*1.1,1+i*1.1)),px=40+i*310,k=seg(u,1.2+i*1.1,2.2+i*1.1);card(px,130,262,130,b[2],a,0);txt(b[0],px+131,172,i===1||i===2?18:21,b[2],{w:900,a});txt(b[1],px+131,206,14,INK,{w:700,a});rr(px+24,230,214,10,5,{fill:'#253044',a});rr(px+24,230,214*k,10,5,{fill:b[2],a});if(i<3)arrow(px+266,195,px+306,195,DIM,{a,lw:3})});
  txt('MME の側の持ち方',1200,110,15,DIM,{al:'right',w:700,a:seg(u,.4,1)});
  txt('「着信できない」ときは、順に見る',60,330,22,GOLD,{al:'left',w:900,a:seg(u,5,5.6)});
  [['PSM 中ではないか'],['eDRX の睡眠中ではないか'],['MME が暗黙の Detach にしていないか']].forEach((r,i)=>{const a=seg(u,5.6+i*1,6.2+i*1);card(60,360+i*72,700,58,GOLD,a,0);big(String(i+1),96,389+i*72,26,GOLD,a);txt(r[0],140,389+i*72,21,INK,{al:'left',w:900,a})});
  const p=seg(u,9,9.6);card(800,360,420,130,GREEN,p,0);txt('PSM は電源 OFF ではない',1010,400,21,GREEN,{w:900,a:p});txt('EMM-REGISTERED のまま、',1010,440,17,INK,{w:700,a:p});txt('呼べないだけ',1010,466,17,INK,{w:700,a:p});
  pill('原因は、機器の故障とは限らない',640,600,RED,{a:seg(u,8.6,9.2),size:19})},'tense');
cap(.5,5,'網の係は、端末が眠っていても、登録を覚えている。ただしタイマーが切れると、暗黙に忘れてしまう。');cap(5.3,10.5,'着信できない原因は、故障とは限らない。PSM中、eDRXの睡眠中、暗黙のDetachの3つを、順に見る。');ev(1.2,'tick');ev(2.3,'tick');ev(3.4,'tick');ev(4.5,'no');

scene(13,'小さなデータを、軽く運ぶ',TAGI,(u,d,t)=>{bgPlant(t);
  const Rw=[['通常の LTE',['データを送るたびに、Service Request、','無線ベアラ（DRB）の確立、','S1-U の経路付けが必要'],['数十バイトの送信のために、','これは重い手順'],RED,'S-GW'],['制御プレーン最適化',['データを NAS（ESM DATA TRANSPORT）に','載せ、MME 経由で運ぶ。','DRB も S1-U も作らない'],['向く：ごく小さなデータ、まれな送信','代償：MME のデータ処理の負荷が上がる'],TEAL,'MME'],['ユーザープレーン最適化',['RRC 接続を一時停止（suspend）して','コンテキストを保持。再開（resume）で','Service Request を省く'],['向く：送受信が時々ある機器','（ある程度の量や頻度）','代償：基地局が、停止中のコンテキストを','持ち続ける'],GOLD,'']];
  Rw.forEach((r,i)=>{const y=100+i*152,a=out(seg(u,.4+i*3,1+i*3));card(50,y,1180,138,r[3],a,0);txt(r[0],80,y+30,22,r[3],{al:'left',w:900,a});r[1].forEach((s,k)=>txt(s,80,y+64+k*22,15,INK,{al:'left',w:700,a}));
    r[2].forEach((s,k)=>txt(s,900,y+30+k*24,15,i===0?RED:INK,{al:'left',w:700,a:a*seg(u,1.8+i*3,2.4+i*3)}));
    const nx=[600,720,840];ipNode(nx[0],y+69,86,40,'端末',DIM,a,{size:15});ipNode(nx[1],y+69,86,40,'基地局',DIM,a,{size:15});if(r[4])ipNode(nx[2],y+69,86,40,r[4],DIM,a,{size:15});
    line(643,y+69,677,y+69,DIM,2,{a});if(r[4])line(763,y+69,797,y+69,DIM,2,{a});
    const g0=1.4+i*3,q=seg(u,g0,g0+1.8);
    if(i===0){if(q>0&&q<1)packet([[643,y+69],[677,y+69],[797,y+69]],q,'',RED);['①','②','③'].forEach((c,k)=>txt(c,[620,720,820][k],y+104,16,RED,{w:900,a:a*seg(u,g0+.3+k*.5,g0+.8+k*.5)}))}
    if(i===1&&q>0&&q<1)packet([[643,y+69],[677,y+69],[797,y+69]],q,'',TEAL);
    if(i===2){const s=seg(u,g0,g0+.8),rs=seg(u,g0+1.4,g0+2.2);if(s>0)pill('停止',660,y+106,GOLD,{a:s*(1-rs),size:14});if(rs>0)pill('再開',780,y+106,GREEN,{a:rs,size:14})}});
  pill('数十バイトのために、重い手順を毎回通らない',640,632,GREEN,{a:seg(u,10,10.6),size:19})},'bright');
cap(.5,5.6,'通常のLTEは、送るたびに重い手順が要る。数十バイトの送信には重すぎる。そこで、2つの最適化がある。');cap(5.9,12.5,'1つは、データを制御の手紙に載せて、MME経由で運ぶ。もう1つは、接続を停止して取っておき、再開で手順を省く。それぞれに代償がある。');ev(1.4,'tick');ev(4.4,'tick');ev(7.4,'tick');ev(10,'ok');

scene(12,'IPを使わずに運ぶ ＝ NIDD',TAGI,(u,d,t)=>{bgPlant(t);
  pill('IP のヘッダの重さは、多くの IoT 機器には無駄',640,110,GOLD,{a:seg(u,.4,1),size:19});
  const XS=[150,470,790,1110],W=190;
  const Rw=[[210,'4G',[['機器',TEAL],['MME',GOLD],['SCEF',BLUE]],[['非 IP の','PDN 接続'],['T6a','（Diameter）'],['API（T8）','']],1.2],[390,'5G',[['機器',TEAL],['SMF',GOLD],['NEF',BLUE]],[['Unstructured','PDU セッション'],['N29',''],['','']],4.4]];
  Rw.forEach((r,i)=>{const a0=seg(u,r[4]-.6,r[4]);txt(r[1],44,r[0]-58,22,i?GREEN:GOLD,{al:'left',w:900,a:a0});
    r[2].forEach((n,k)=>ipNode(XS[k],r[0],W,86,n[0],n[1],a0));
    for(let k=0;k<2;k++){const b=seg(u,r[4]+k*1.1,r[4]+.6+k*1.1),x1=XS[k]+W/2+6,x2=XS[k+1]-W/2-6;arrow(x1,r[0],x2,r[0],DIM,{a:b,lw:3});txt(r[3][k][0],(x1+x2)/2,r[0]-32,14,INK,{w:700,a:b});txt(r[3][k][1],(x1+x2)/2,r[0]-16,14,INK,{w:700,a:b})}
    const q=seg(u,r[4]+2.2,r[4]+4.2);if(q>0&&q<1)packet([[XS[0]+W/2,r[0]],[XS[1]-W/2,r[0]],[XS[1]+W/2,r[0]],[XS[2]-W/2,r[0]]],q,'',i?GREEN:GOLD)});
  ipNode(XS[3],300,200,230,'アプリケーション',DIM,seg(u,1,1.6),{size:19});arrow(XS[2]+W/2+6,210,XS[3]-100-4,250,DIM,{a:seg(u,3.4,4),lw:3});arrow(XS[2]+W/2+6,390,XS[3]-100-4,350,DIM,{a:seg(u,6.6,7.2),lw:3});
  pill('監視イベント：PSM 中の機器が「いつ届くようになったか」を知らせる',640,540,TEAL,{a:seg(u,8,8.6),size:18});pill('レート制御：コアを守るため、機器ごとの送信回数を制限する',640,596,GOLD,{a:seg(u,9.6,10.2),size:18});
  txt('SCEF／NEF：機器の情報を、アプリに公開する窓口の機能',640,652,16,DIM,{w:700,a:seg(u,10.6,11.2)})},'cool');
cap(.5,6,'4Gでは、非IPの道でデータを運び、SCEFを通してアプリに渡す。5Gでは、SMFとNEFの間を運ぶ。');cap(6.3,11.5,'SCEFやNEFは、PSM中の機器がいつ届くようになったかを、アプリに知らせることもできる。送る回数の制限もある。');ev(1.2,'tick');ev(4.4,'tick');ev(8,'ping');ev(9.6,'ok');

scene(12,'運用で気をつけること',TAGI,(u,d,t)=>{bgPlant(t);
  const C=[['PSM の同期',['多数の機器が同じ時刻に起きると、','シグナリングが急増する','→ 周期を、機器ごとにずらす'],RED],['3つが一致しているか',['網（MME）の設定、加入データ、','端末の能力のすべてで決まる','網が値を変える、対応しないこともある'],GOLD],['着信のある用途',['「いつまでに届けばよいか」から、','eDRX や PSM の値を決める','（到達遅延が、設計の起点）'],TEAL],['ローミング',['訪問網が PSM／eDRX／CIoT に','対応していないと、期待した省電力にならず、','機器の電池が減る'],BLUE]];
  C.forEach((c,i)=>{const a=out(seg(u,.6+i*2,1.3+i*2)),px=60+(i%2)*600,py=130+Math.floor(i/2)*210;card(px,py,560,185,c[2],a);txt(c[0],px+30,py+40,26,c[2],{al:'left',w:900,a});c[1].forEach((s,k)=>txt(s,px+30,py+86+k*30,17,INK,{al:'left',w:700,a}))});
  txt('PSM と eDRX の値は、機器まかせにしない',640,590,24,INK,{w:900,a:seg(u,9,9.8),glow:GREEN})},'road');
cap(.5,6,'運用では、まず同期に注意する。多数の機器が同じ時刻に起きると、信号が急増する。周期は機器ごとにずらす。');cap(6.3,11.5,'網と契約と端末の設定がそろっているか。着信が要る用途は、必要な到達遅延から値を決める。ローミングでは電池が減ることもある。');for(let i=0;i<4;i++)ev(.6+i*2,'tick');

scene(14,'',TAGI,(u,d,t)=>{endcard(u,t,'眠る時間を、網と約束する。','IoTの省電力：電池を守る代わりに、呼べない時間を設計する')},'bright');
cap(.8,6.5,'眠る時間の長さは、「いつまでに届けばよいか」から決める。');ev(2,'big');
