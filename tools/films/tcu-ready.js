// TCUの量産準備 — 設定・統合・量産（通信の講義室 第37章）
// 筋：1 台の通信機（TCU）を画面の真ん中に置き、本文の 12 項目の設定を 1 つずつ入れる。
//     設定票で記録し、保持を試験し、開発キット・実車・量産で確かめることを見て、量産のあとの変更までを追う。
const trC='#C5DD6A';
const TAG=['TCU READY',trC];

// ---- 台本内の部品（tr 接頭辞）----
function tr_note(s,a){txt(s||'架空の 1 件の例',1244,702,14,DIM,{al:'right',w:700,a:a??1})}
const TR_CHIP=['無線','FW','SIM','電力','APN','SMS','音声','eCall','IP/TLS','診断','OTA','製造'];
// 画面の下の棚：入った設定の数（小数可）だけ灯る
function tr_chips(nf,a){a=a??1;for(let i=0;i<12;i++){const px=62+i*98.5,on=clamp(nf-i);
  rr(px,672,92,32,9,{fill:on>.5?'rgba(197,221,106,.26)':'rgba(6,12,24,.7)',stroke:on>.5?trC:'#4a5568',lw:2,a});
  txt(TR_CHIP[i],px+46,689,16,on>.5?INK:DIM,{w:700,a})}}
// 設定 1 件の札（左上が px,py の中心ではなく、中心で置く）
function tr_card(px,py,name,sub,col,a,done){
  rr(px-180,py-50,360,100,14,{fill:'rgba(8,16,30,.94)',stroke:col,lw:3,a,glow:col,blur:12});
  txt(name,px-162,py-18,24,INK,{al:'left',w:900,a});
  K.fit(sub,px-162,py+20,326,17,DIM,{al:'left',w:500,a});
  if(done>0)check(px+148,py-26,22,GREEN,done)}
// 設定を 1 つ入れる場面（3 つの場面で共通）
function tr_install(u,t,items,base,cols){
  const P=[[210,190],[1070,190],[210,450],[1070,450]],E=[[[390,190],[480,190],[535,285]],[[890,190],[800,190],[745,285]],[[390,450],[480,450],[535,365]],[[890,450],[800,450],[745,365]]];
  let nf=base;
  K.tcu(640,325,{s:2.4,label:'通信機（TCU）',t,col:BLUE});
  items.forEach((it,i)=>{const s0=1+i*2.9,c=cols[i],pts=E[i];
    tr_card(P[i][0],P[i][1],it[0],it[1],c,seg(u,s0,s0+.6),seg(u,s0+2,s0+2.4));
    K.link(pts,c,{k:seg(u,s0+.5,s0+1.3),a:seg(u,s0+.4,s0+.8),lw:3});
    packet(pts,seg(u,s0+1,s0+2),null,c);
    K.burst(640,325,seg(u,s0+2,s0+2.7),c,{r:90,r0:60,n:14});
    nf+=seg(u,s0+2,s0+2.4);
    if(seg(u,s0+2,s0+2.2)>0&&seg(u,s0+2.7,s0+2.8)<1)rr(528,215,224,220,40,{stroke:c,lw:3,a:.6*(1-seg(u,s0+2,s0+2.7)),glow:c})});
  tr_chips(nf)}

// ============================================================ 1. 題
scene(7,'',TAG,(u,d,t)=>{
  K.bg('night',t);
  const a=seg(u,.4,1.4);
  title('TCUの量産準備','設定・統合・量産',a,{y:220,size:72,k:'クルマの通信機を、量産にのせるまで',kc:trC});
  K.rings(640,500,t,TEAL,{max:110,a:seg(u,1.2,2)*.8,clip:[540,420,200,160]});
  K.tcu(640,500,{s:1.7,a:seg(u,1,1.8),col:BLUE});
},'bright');
cap(.5,6.6,'クルマの通信機を、設定して、組みこみ、量産にのせるまで。');ev(.6,'ding');ev(2,'ping');

// ============================================================ 2. つかみ：APN 1 行では終わらない
scene(12,'APN を 1 行入れれば、終わり？',TAG,(u,d,t)=>{
  K.bg('grid',t);
  txt('APN を 1 行入れれば、終わり？',640,70,36,INK,{w:900,a:seg(u,0,.7)});
  K.tcu(640,340,{s:2.2,label:'通信機（TCU）',t,col:BLUE});
  const pts=[[180,340],[400,340],[535,340]];
  pill('APN',150,340,trC,{size:26,a:seg(u,.6,1.1)*(1-seg(u,2.6,3))});
  if(u<3){K.link(pts,trC,{k:seg(u,1.1,2),a:seg(u,1,1.3)});packet(pts,seg(u,1.4,2.6),null,trC)}
  K.burst(640,340,seg(u,2.6,3.3),trC,{r:90,r0:60});
  const Q=[['どこから取る？','設定の取得元',250,190],['どこに保つ？','設定の保持先',1030,190],['だれが変える？','設定の更新者',250,490],['初期化のあと、戻る？','初期化後の復元',1030,490]];
  Q.forEach((q,i)=>{const s0=3.6+i*1.5,a=seg(u,s0,s0+.6);
    K.link([[q[2]<640?q[2]+130:q[2]-130,q[3]],[q[2]<640?535:745,q[3]<340?290:390]],GOLD,{dim:1,k:seg(u,s0,s0+.8),a});
    pill(q[0],q[2],q[3],GOLD,{size:24,a});
    txt(q[1],q[2],q[3]+44,17,DIM,{w:700,a})});
  pill('1 行では終わらない',640,620,RED,{size:26,a:seg(u,10,10.8)});
},'cool');
cap(.5,5.6,'APN を一行入れれば、通信機の準備は終わり？');
cap(6,11.8,'終わらない。取得元、保持先、更新者、初期化後まで決める。');
ev(2.5,'thud');ev(4,'blip');ev(5.5,'blip');ev(7,'blip');ev(8.5,'blip');ev(10,'no');

// ============================================================ 3. 設定を入れる ①土台
const TR_A=[['無線ハード','販売国の band／アンテナ／GNSS共存'],['モデムFW','承認版／RAT・band選択／IMS構成'],['SIM・eUICC','EID読出し／profile状態／電源時序'],['低消費電力','PSM/eDRX／wake／電源断条件']];
scene(14,'設定を入れる ①土台',TAG,(u,d,t)=>{
  K.bg('room',t,{dim:.3});
  tr_install(u,t,TR_A,0,[TEAL,TEAL,GOLD,GREEN]);
  txt('①土台：無線・モデム・SIM・電力',640,64,28,trC,{w:900,a:seg(u,0,.7)});
},'cool');
cap(.5,6.5,'通信機の中に、設定を一つずつ入れていく。まず土台から。');
cap(7,13.6,'無線、モデムのファーム、SIM、電力。それぞれに確かめる点がある。');
ev(2.8,'ok');ev(5.7,'ok');ev(8.6,'ok');ev(11.5,'ok');ev(1.3,'tick');ev(4.2,'tick');ev(7.1,'tick');ev(10,'tick');

// ============================================================ 4. 設定を入れる ②通信
const TR_B=[['APN/DNN','設定元／context ID／IPの型／認証方式'],['SMS','採用経路／MO/MT／通知先／期限'],['IMS/音声','登録条件／codec／緊急呼／fallback'],['eCall','MSD／GNSS／再呼出／バックアップ電源']];
scene(14,'設定を入れる ②通信',TAG,(u,d,t)=>{
  K.bg('room',t,{dim:.3});
  tr_install(u,t,TR_B,4,[BLUE,GOLD,TEAL,RED]);
  txt('②通信：APN・SMS・音声・eCall',640,64,28,trC,{w:900,a:seg(u,0,.7)});
},'cool');
cap(.5,6.5,'つぎは通信の設定。APN、SMS、音声、そして eCall。');
cap(7,13.6,'どれにも、確かめる点がある。一つずつ入れていく。');
ev(2.8,'ok');ev(5.7,'ok');ev(8.6,'ok');ev(11.5,'ok');ev(1.3,'tick');ev(4.2,'tick');ev(7.1,'tick');ev(10,'tick');

// ============================================================ 5. 設定を入れる ③上の層・運用
const TR_C=[['IPとTLS','DNS／時刻／MTU／route／CA／mTLS'],['診断','cause／reset理由／ring buffer／時刻'],['OTAと復旧','更新方式／署名／電源条件／復旧経路'],['製造・交換','個別鍵／シリアル対応／校正／検査／初期化']];
scene(14,'設定を入れる ③運用',TAG,(u,d,t)=>{
  K.bg('paper',t);
  tr_install(u,t,TR_C,8,[BLUE,GREEN,GOLD,RED]);
  txt('③運用：IP と TLS・診断・更新・製造',640,64,28,trC,{w:900,a:seg(u,0,.7)});
  const k=seg(u,12.2,13);if(k>0)pill('12 項目、そろった',640,606,GREEN,{size:22,a:k});
},'cool');
cap(.5,6.5,'最後は、運用の側。IP と暗号、診断、更新、製造と交換。');
cap(7,13.6,'十二の項目が入って、はじめて通信機の中がそろう。');
ev(2.8,'ok');ev(5.7,'ok');ev(8.6,'ok');ev(11.5,'ok');ev(12.3,'ding');ev(1.3,'tick');ev(4.2,'tick');ev(7.1,'tick');ev(10,'tick');

// ============================================================ 6. 設定管理票：七つの記録
scene(13,'設定ごとに、七つを記録する',TAG,(u,d,t)=>{
  K.bg('grid',t);
  txt('各設定に、七つを書きとめる',640,64,32,INK,{w:900,a:seg(u,0,.7)});
  K.tcu(640,330,{s:1.9,label:'通信機（TCU）',t,col:BLUE});
  const R=[['正本の場所',230,150],['誰が変更するか',230,290],['反映タイミング',230,430],['再起動後の保持',1050,150],['工場初期化後',1050,290],['ローミング中',1050,430],['旧版との互換性',640,600]];
  const TP=[[535,300],[535,330],[535,360],[745,300],[745,330],[745,360],[640,455]];
  R.forEach((r,i)=>{const s0=1.2+i*1.3,a=seg(u,s0,s0+.5),c=[TEAL,GOLD,BLUE,GREEN,RED,trC,GOLD][i];
    const from=i===6?[640,572]:[r[1]<640?r[1]+120:r[1]-120,r[2]];
    K.link(i===6?[[640,570],[640,470]]:[from,TP[i]],c,{dim:1,k:seg(u,s0,s0+.7),a,lw:2.5});
    K.badge(String(i+1),r[1]-(tw(r[0],22,700)+26)/2-26,r[2],c,{a,r:17,fill:0});
    pill(r[0],r[1],r[2],c,{size:22,a,glow:seg(u,s0+.5,s0+.9)*(1-seg(u,s0+1.5,s0+2))?c:null});
    packet(i===6?[[640,570],[640,470]]:[from,TP[i]],seg(u,s0+.6,s0+1.2),null,c)});
  pill('FW・profile・事業者の設定と、セットで版を管理',640,690,GOLD,{size:19,a:seg(u,10.8,11.6)});
},'cool');
cap(.5,6.4,'設定管理票には、設定ごとに七つのことを書く。');
cap(6.8,12.6,'正本の場所、変更する人、反映の時機、再起動や初期化のあと。');
ev(1.4,'tick');ev(2.7,'tick');ev(4,'tick');ev(5.3,'tick');ev(6.6,'tick');ev(7.9,'tick');ev(9.2,'tick');ev(11,'ok');

// ============================================================ 7. 設定票の例と、版のセット
scene(13,'設定票の例',TAG,(u,d,t)=>{
  K.bg('paper',t);
  const L=['setting_id: DATA-CONTEXT-01','owner: TCU configuration team','source_of_truth: approved connectivity ICD','apn_or_dnn: <合意値>','apply_when: initial provisioning + approved configuration update','persistence_test: reboot / power loss / factory reset','verification: assigned IP + DNS + TLS + application ACK'];
  K.console(40,100,760,340,L,seg(u,.8,7)*L.length,{title:'量産向け設定票の例（本文の例）',col:trC,t,hl:u>8?[5,6]:null,hlc:GOLD,typeAll:true,size:18});
  K.tcu(1020,190,{s:1.3,label:'通信機',t,col:BLUE,a:seg(u,.4,1)});
  const ys=K.stack(1020,400,330,[{label:'通信事業者の設定',col:GOLD},{label:'profile の版',col:TEAL},{label:'ファーム（FW）の版',col:BLUE}],{k:seg(u,8,11)*3,h:52});
  txt('セットで版を管理',1020,520,22,trC,{w:900,a:seg(u,10.5,11.2)});
  pill('APN の文字列だけを、メールで渡す',440,520,DIM,{size:20,a:seg(u,4.5,5.2)});
  K.cross(240,520,26,RED,seg(u,6,6.6));
  txt('この運用は、卒業',440,572,22,RED,{w:900,a:seg(u,6.4,7)});
},'cool');
cap(.5,6.6,'これが設定票の例。保持の試験と、確かめ方まで書いておく。');
cap(7,12.6,'APN の文字列だけを渡す運用は卒業。版は、セットで管理する。');
ev(1.5,'tick');ev(3,'tick');ev(4.5,'tick');ev(6.2,'no');ev(8.5,'blip');ev(9.5,'blip');ev(10.5,'blip');

// ============================================================ 8. 試験の段
scene(14,'開発キット、実車、量産',TAG,(u,d,t)=>{
  K.bg('grid',t);
  txt('開発キット・実車・量産で、確かめることがちがう',640,60,32,INK,{w:900,a:seg(u,0,.7)});
  const Z=[[40,'開発キット',BLUE],[450,'実車',trC],[860,'量産',GOLD]];
  Z.forEach((z,i)=>K.zone(z[0],110,380,440,z[2]===undefined?'':z[1],z[2],{a:seg(u,.2+i*.3,.8+i*.3),fill:'rgba(8,16,30,.35)'}));
  K.laptop(230,340,{s:1.1,a:seg(u,.8,1.4),col:BLUE});
  car(640,430,{a:seg(u,1.1,1.7)});
  K.factory(1050,340,{s:1.2,a:seg(u,1.4,2),t});
  const xs=[230,640,1050],mv=ease(seg(u,3.2,4.6))+ease(seg(u,8,9.4)),px=K.lerp(xs[0],xs[1],clamp(mv))+K.lerp(0,xs[2]-xs[1],clamp(mv-1));
  arrow(425,330,445,330,DIM,{lw:3,h:9,a:seg(u,3,3.6)});arrow(835,330,855,330,DIM,{lw:3,h:9,a:seg(u,7.8,8.4)});
  K.tcu(px,195,{s:.8,a:seg(u,.6,1.2),col:BLUE});
  const T=[[['動作実績を、','量産へそのまま転用しない'],2],[['認証済みでも、アンテナ・筐体・','車両電源・ソフト統合後の試験は要る'],5],[['量産承認：量産工程・','版固定・国別結果'],9.6]];
  T.forEach((tt,i)=>{const a=seg(u,tt[1],tt[1]+.7);K.lines(tt[0],xs[i],tt[0].length>1?490:500,19,INK,{w:700,a,lh:28,maxW:340})});
  pill('規格適合・事業者の承認・実車統合・事業の受け入れは、別の判定',640,620,GOLD,{size:20,a:seg(u,11.4,12.2)});
  tr_note('三つの並べ方は、説明用の整理');
},'warm');
cap(.5,6.4,'開発キット、実車、量産。場所ごとに、確かめることがちがう。');
cap(6.8,13.4,'認証済みのモジュールでも、車に載せたあとの試験は、要る。');
ev(1,'tick');ev(3.4,'whoosh');ev(8.2,'whoosh');ev(12,'ok');

// ============================================================ 9. 落とし穴：開発キットと実車
scene(13,'落とし穴：開発キットと実車',TAG,(u,d,t)=>{
  K.bg('desk',t,{dim:.4,ground:false});
  const [L,R]=K.split(seg(u,.2,.8),{lt:'開発キット',rt:'実車',lc:BLUE,rc:trC,y0:90,y1:560});
  const a=seg(u,.8,1.4);
  K.rings(L[0]+L[2]/2,300,t,TEAL,{max:130,a:a*.9,clip:[L[0]+L[2]/2-60,250,120,100]});
  K.tcu(L[0]+L[2]/2,300,{s:1.5,a,col:BLUE});
  txt('車体に載せる前',L[0]+L[2]/2,440,24,TEAL,{w:900,a:seg(u,1.6,2.2)});
  const cx=R[0]+R[2]/2;
  car(cx,450,{a});
  K.rings(cx,330,t,GOLD,{max:50,a:seg(u,3,3.6)*.8,clip:[cx-30,300,60,60]});
  K.tcu(cx,330,{s:.9,a,col:BLUE});
  txt('車体に載せると、感度が変わる',cx,500,22,GOLD,{w:900,a:seg(u,4,4.6)});
  pill('同じ LTE/5G の表記でも、band がちがう',640,605,RED,{size:20,a:seg(u,6,6.8)});
  pill('開発キットで動いた FW を、量産にそのまま使わない',640,650,RED,{size:20,a:seg(u,8.6,9.4)});
  tr_note('図は説明用のイメージ',seg(u,.8,1.4));
},'tense');
cap(.5,6.6,'同じ表記でも、band がちがう。車体に載せると、感度も変わる。');
cap(7,12.6,'開発キットで動いたファームを、量産にそのまま転用しない。');
ev(1.2,'blip');ev(4,'no');ev(6.2,'no');ev(8.8,'no');

// ============================================================ 10. 保持の試験と確認
scene(13,'保持を試験し、確かめる',TAG,(u,d,t)=>{
  K.bg('room',t,{dim:.3});
  txt('設定は、止まっても、戻っても、残るか',640,60,30,INK,{w:900,a:seg(u,0,.7)});
  const E=[['再起動',300,1.2,'保持を確かめる'],['電源断',640,3.6,'保持を確かめる'],['工場初期化',980,6,'復元を確かめる']];
  let on=1;E.forEach(e=>{on-=.8*seg(u,e[2],e[2]+.5)*(1-seg(u,e[2]+1,e[2]+1.6))});
  K.tcu(640,220,{s:1.7,label:'通信機（TCU）',on,t,col:BLUE});
  E.forEach((e,i)=>{const s0=e[2],a=seg(u,s0-.5,s0),act=seg(u,s0,s0+.4)*(1-seg(u,s0+1.6,s0+2));
    pill(e[0],e[1],410,GOLD,{size:24,a,glow:act?GOLD:null});
    K.burst(640,220,seg(u,s0+1,s0+1.7),GREEN,{r:90,r0:60});
    const ok=seg(u,s0+1.2,s0+1.8);if(ok>0){check(e[1],455,26,GREEN,ok);txt(e[3],e[1],490,19,GREEN,{w:700,a:ok})}});
  const items=[{label:['割り当て','られた IP']},{label:'DNS'},{label:'TLS'},{label:['アプリの','応答']}];
  txt('確認は、4 つ',640,545,20,trC,{w:900,a:seg(u,8,8.6)});
  K.steps(640,610,980,items,seg(u,8.4,12)*4,{t,a:seg(u,8,8.6)});
},'cool');
cap(.5,6.6,'設定は、再起動、電源断、工場初期化のあとにも確かめる。');
cap(7,12.6,'確認は、割り当てられた IP、DNS、TLS、アプリの応答まで。');
ev(1.4,'down');ev(2.8,'up');ev(3.8,'down');ev(5.2,'up');ev(6.2,'down');ev(7.6,'up');ev(8.8,'tick');ev(9.8,'tick');ev(10.8,'tick');ev(11.8,'ok');

// ============================================================ 11. 量産の前に確かめる
scene(13,'量産の前に確かめる',TAG,(u,d,t)=>{
  K.bg('factory',t,{dim:.4});
  txt('量産の前に、確かめること',380,64,30,INK,{w:900,a:seg(u,0,.7)});
  const items=['band・アンテナ・量産 FW を固定','APN の設定元と、復元を試験','SMS の受信通知・保存・符号化','電源断・PSM/eDRX・wake','Secure Boot・鍵の保護','署名つき OTA と、中断からの復旧','量産試験鍵・debug 口を整理','cause と UTC を含むログ'];
  K.checklist(40,100,660,items,seg(u,1,8.6)*8,{rowH:56,col:trC});
  K.tcu(1000,260,{s:2,label:'通信機（TCU）',t,col:BLUE});
  txt('製造・交換の落とし穴',1000,430,21,RED,{w:900,a:seg(u,9,9.6)});
  ['共通の秘密鍵','試験 profile の消し忘れ','VIN の対応ミス'].forEach((s,i)=>pill(s,1000,475+i*48,RED,{size:19,a:seg(u,9.6+i*.9,10.2+i*.9)}));
},'warm');
cap(.5,6.6,'量産の前に、八つを確かめる。帯域、設定の復元、SMS、電源断。');
cap(7,12.8,'鍵の保護、更新、試験用の鍵、ログ。製造では、鍵と対応表の落とし穴。');
ev(1.5,'tick');ev(2.9,'tick');ev(4.3,'tick');ev(5.7,'tick');ev(7.1,'tick');ev(8.5,'tick');ev(9.8,'no');ev(10.8,'no');ev(11.6,'no');

// ============================================================ 12. 量産のあとで変える
scene(14,'量産のあとで変える',TAG,(u,d,t)=>{
  K.bg('paper',t);
  txt('量産のあと、一部だけ変えると',330,64,30,INK,{w:900,a:seg(u,0,.7)});
  const P=[['モデム FW',150],['profile',270],['ホスト',390]];
  P.forEach((p,i)=>{const a=seg(u,.6+i*.4,1.2+i*.4),sw=i===2?seg(u,4,4.8):0,c=i===2&&sw>.5?GOLD:[BLUE,TEAL,GREEN][i];
    rr(60,p[1]-40,300,80,14,{fill:'rgba(8,16,30,.94)',stroke:c,lw:3,a,glow:c,blur:10});
    txt(p[0],90,p[1]-8,24,INK,{al:'left',w:900,a});
    txt(sw>.5?'新しい版':'運用中の版',90,p[1]+22,17,sw>.5?GOLD:DIM,{al:'left',w:700,a})});
  line(380,150,380,390,GOLD,3,{a:seg(u,2.2,2.8)});line(380,150,400,150,GOLD,3,{a:seg(u,2.2,2.8)});line(380,390,400,390,GOLD,3,{a:seg(u,2.2,2.8)});
  const bad=seg(u,5.4,6);
  pill('互換の組合せ',520,270,bad>0?RED:GREEN,{size:22,a:seg(u,2.6,3.2)});
  K.cross(520,320,34,RED,bad);
  K.stamp('組合せが壊れる',210,520,RED,seg(u,5.6,6.2),{size:34});
  const G=[{label:'変更の影響'},{label:'互換性'},{label:'試験結果'},{label:'段階展開'},{label:['戻す・復旧','の条件']}];
  txt('変更の承認に要るもの',960,64,24,trC,{w:900,a:seg(u,6.5,7.2)});
  K.steps(960,340,500,G,seg(u,7,12.4)*5,{vert:true,bw:340,h:62,t,a:seg(u,6.8,7.4)});
  tr_note('架空の 1 件の例');
},'tense');
cap(.5,6.6,'ファーム、プロファイル、ホスト。一つだけ変えると、組合せを壊すことがある。');
cap(7,13.4,'変える前に、影響、互換性、試験、段階展開、復旧の条件を決める。');
ev(1,'tick');ev(1.8,'tick');ev(2.6,'tick');ev(4.4,'whoosh');ev(5.8,'no');ev(8,'tick');ev(9.4,'tick');ev(10.8,'tick');ev(12.4,'ok');

// ============================================================ 13. まとめ
scene(10,'まとめ',TAG,(u,d,t)=>{
  K.bg('grid',t);
  K.recap(u,['設定は、取得元・保持先・更新者・復元まで決める','設定票に七つを書き、版をセットで管理する','開発キットの実績を、量産へそのまま持ちこまない','量産のあとの変更は、互換と復旧の条件を決めてから'],{col:trC,t0:.6,step:1.6});
},'bright');
cap(.5,9.6,'決める。記録する。確かめる。そして、変えるときも決めてから。');

// ============================================================ 14. しめ
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'設定は、一行では終わらない','TCUの量産準備'),'bright');
cap(.5,6,'通信機の設定は、一行では終わらない。');
cap(6.6,13.4,'決めて、記録して、確かめて、量産へ。');ev(1,'ding');
