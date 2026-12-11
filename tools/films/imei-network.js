// IMEIとネットワーク — 照会・EIR・保護（通信の講義室 第55章）
// 筋：LTE の Attach に失敗する 1 台の車載モジュール（架空の 1 件）。網が IMEI を尋ね、EIR に照会し、ブラックと返って拒否されるまでを追う。
const IC='#5CC3C7';
const TAG=['IMEI & NETWORK',IC];
const IW={ue:IC,mme:GOLD,eir:'#F28FB3',amf:GREEN};

// 場面の右下の小さな注記
function iw_note(s,a=1){txt(s||'架空の 1 件の例',1244,702,14,DIM,{al:'right',w:700,a})}
// 章のログ 8 行（本文の文面のまま）
const IW_LOG=[
 '10:02:11.204 MME  S1AP InitialUEMessage: NAS Attach Request received  imsi=00101*********',
 '10:02:11.310 MME  NAS Authentication Response received: RES matches (authentication OK)',
 '10:02:11.355 MME  NAS Security Mode Complete received  imeisv=00123456******01',
 '10:02:11.402 MME  S6a ULA from HSS: result=DIAMETER_SUCCESS (subscription data received)',
 '10:02:11.405 MME  S13 ECR sent to EIR: imei=00123456******',
 '10:02:11.431 MME  S13 ECA from EIR: result=DIAMETER_SUCCESS equipment-status=BLACKLISTED',
 '10:02:11.433 MME  NAS Attach Reject sent  emm-cause=6 (Illegal ME)',
 '10:02:11.440 MME  S1AP UE Context Release Command sent'];

// ============================================================ 1. 題
scene(7,'',TAG,(u,d,t)=>{K.bg('grid',t);
  K.tcu(250,480,{s:1.3,a:seg(u,.2,.8)});K.server(640,480,{s:1.3,a:seg(u,.4,1),t});K.db(1030,480,{s:1.3,a:seg(u,.6,1.2)});
  K.link([[330,480],[550,480]],IC,{k:seg(u,1.6,3),arrow:1});K.link([[730,480],[950,480]],'#F28FB3',{k:seg(u,2.4,3.8),arrow:1});
  K.flowDots([[330,480],[550,480],[730,480],[950,480]],t,GOLD2,{n:7,a:seg(u,3.8,4.4)});
  title('IMEIとネットワーク','照会・EIR・保護',seg(u,.4,1.4),{y:210,size:72,k:'通信の講義室 第55章',kc:IC})},'cool');
cap(.6,6.4,'網は、端末の番号を尋ねて、台帳に照会する。その手順を追います。');ev(.5,'ping');ev(3,'whoosh');

// ============================================================ 2. つかみ：SIM は同じ。この機器だけ弾かれる
scene(14,'同じSIMなのに、この機器だけ',TAG,(u,d,t)=>{K.bg('grid',t);
  const a1=seg(u,.2,.8);
  K.tcu(180,230,{s:1,label:'車載モジュール',a:a1});
  K.phone(180,480,{s:1,label:'別の機器',a:seg(u,.5,1.1)});
  K.node(1060,355,220,76,'MME',{icon:'server',col:GOLD,sub:'4G の受付',led:GREEN,a:a1});
  const L1=[[250,230],[1060,230],[1060,317]],L2=[[250,480],[1060,480],[1060,393]];
  K.link(L1,RED,{dim:1,k:seg(u,1.4,2.6),a:seg(u,1.4,2)});
  K.cross(700,230,32,RED,seg(u,2.8,3.3));K.burst(700,230,seg(u,2.8,3.5),RED);
  pill('Attach に失敗',700,176,RED,{size:19,a:seg(u,3,3.6)});
  // SIM が、上の段から下の段へ移る
  const mv=ease(seg(u,5,6.6));
  K.sim(430,230+(480-230)*mv,{s:.8,label:'SIM',a:seg(u,3.8,4.4)});
  K.link(L2,GREEN,{k:seg(u,6.8,7.8),arrow:1,a:seg(u,6.6,7)});
  check(700,480,34,GREEN,seg(u,8,8.5));K.burst(700,480,seg(u,8,8.7),GREEN);
  pill('つながる',700,534,GREEN,{size:19,a:seg(u,8.2,8.8)});
  K.badge('?',640,355,GOLD,{r:26,fill:1,a:seg(u,10,10.6)});
  pill('SIMは正常。なのに、この機器だけが弾かれる',640,640,GOLD,{size:21,a:seg(u,10.4,11.2)});
  iw_note()},'tense');
cap(.5,6,'車載モジュールが、Attachに失敗する。');
cap(6.4,13.5,'同じSIMを別の機器に入れると、つながる。何が弾かれたのか。');ev(2.8,'no');ev(5,'whoosh');ev(8,'ok');ev(10.2,'ping');

// ============================================================ 3. 4G：網が尋ねて、EIR に照会する
const iw_s3=K.seq({x0:60,x1:770,y0:92,y1:684,rowH:106,num:true,actors:[
  {id:'u',label:'端末',sub:'車載モジュール',col:IW.ue,icon:'tcu'},
  {id:'m',label:'MME',sub:'4G（EPS）',col:IW.mme,icon:'server'},
  {id:'e',label:'EIR',sub:'機器識別台帳',col:IW.eir,icon:'db'}],
 msgs:[
  {t:1,from:'u',to:'m',label:'Attach Request',note:'IMEIは、まだ網に渡っていない'},
  {t:3,from:'m',to:'u',label:'Identity Request（IMEISV）',note:'identity type：IMEIかIMEISV'},
  {t:5,from:'u',to:'m',label:'Identity Response（IMEISV）',dash:true,note:'IMEIまたはIMEISVを返す'},
  {t:8,from:'m',to:'e',label:'ME-Identity-Check-Request',note:'S13・Terminal-Information'},
  {t:10.4,from:'e',to:'m',label:'ME-Identity-Check-Answer',dash:true,note:'Equipment-Statusで判定'}]});
scene(17,'4G：網が尋ねて、EIRに照会する',TAG,(u,d,t)=>{K.bg('grid',t);iw_s3.draw(u,1,{});
  const ta=seg(u,11.8,12.4);
  txt('IMEISVを取る別の形もある',1015,128,19,IW.mme,{w:700,a:ta});
  K.table(800,160,{cols:[{label:'4G の別の形',w:430}],rows:[['Security Mode Command で要求'],['Security Mode Complete で受け取る']],k:seg(u,12.2,14.4)*2,rowH:56,size:17,col:IW.mme,a:ta});
  pill('網が尋ねて、受け取る',1015,400,IC,{size:22,a:seg(u,14.6,15.2)});
  pill('照会するかどうかは、事業者・国の方針',1015,470,GOLD,{size:17,a:seg(u,15.4,16)});
  },'cool');
cap(.5,4.8,'IMEIは、網が尋ねて受け取るのが基本。');
cap(5,7.8,'MMEが尋ね、端末が答える。');
cap(8,11.8,'MMEは、受け取ったIMEIをEIRに照会する。');
cap(12.2,16.6,'EIRは判定を返す。照会するかは、事業者・国の方針。');
ev(1,'up');ev(3,'dn');ev(5,'up');ev(8,'whoosh');ev(10.4,'dn');ev(14.8,'ok');

// ============================================================ 4. 5G：AMF が PEI を取得して、5G-EIR に照会する
const iw_s4=K.seq({x0:60,x1:1230,y0:92,y1:684,num:true,actors:[
  {id:'u',label:'端末',sub:'車載モジュール',col:IW.ue,icon:'tcu'},
  {id:'a',label:'AMF',sub:'登録の係',col:IW.amf,icon:'operator'},
  {id:'e',label:'5G-EIR',sub:'機器識別台帳',col:IW.eir,icon:'db'}],
 msgs:[
  {t:1,from:'u',to:'a',label:'Registration Request（SUCI）',note:'PEIはまだ含まれない'},
  {t:3,from:'a',to:'a',label:'NASセキュリティ確立',note:'認証のあと'},
  {t:5,from:'a',to:'u',label:'Identity Request（PEI）',note:'AMFがPEIを要求'},
  {t:6.8,from:'u',to:'a',label:'Identity Response（PEI）',dash:true,note:'保護された状態で。IMEIまたはIMEISV'},
  {t:9.6,from:'a',to:'e',label:'N5g-eir_EquipmentIdentityCheck',note:'PEIを照会（参照点 N17）'},
  {t:11.8,from:'e',to:'a',label:'機器の状態を返す',dash:true,note:'ホワイト／グレー／ブラック'}]});
scene(17,'5G：AMFがPEIを取得して、照会する',TAG,(u,d,t)=>{K.bg('room',t,{dim:.25});iw_s4.draw(u,1,{});
  const sa=seg(u,14,14.7);if(sa>0){K.shield(1130,330,{s:.8,mark:'lock',a:sa});pill('PEIも、平文で流さない',1130,420,GREEN,{size:16,a:sa})}
  },'cool');
cap(.5,4.6,'5Gでは、AMFがPEIを取得する。');
cap(4.8,9.4,'PEIは、認証とNASセキュリティのあとに、保護して送る。');
cap(9.7,13.9,'AMFは、PEIを5G-EIRに照会する。');
cap(14.2,16.7,'ここも、照会するかは方針しだい。');
ev(1,'up');ev(3,'tick');ev(5,'dn');ev(6.8,'up');ev(9.6,'whoosh');ev(11.8,'dn');ev(14.2,'ok');

// ============================================================ 5. 4G と 5G を並べる
scene(13,'4Gと5Gを並べる',TAG,(u,d,t)=>{K.bg('paper',t);
  txt('4G と 5G：呼び名と道が違う',640,60,28,INK,{w:900,a:seg(u,0,.7)});
  const B=BLUE,G=GREEN;
  K.table(110,110,{cols:[{label:'',w:170},{label:'4G（EPS）',w:330},{label:'5G（5GS）',w:500}],
    rows:[['取得する係',{s:'MME',col:B},{s:'AMF',col:G}],
          ['端末の番号',{s:'IMEI／IMEISV',col:B},{s:'PEI（IMEIまたはIMEISV）',col:G}],
          ['尋ね方',{s:'Identity Request',col:B},{s:'NASセキュリティ確立後に要求',col:G}],
          ['照会の道',{s:'S13・ECR／ECA',col:B},{s:'N17・N5g-eir_EquipmentIdentityCheck',col:G}],
          ['規格',{s:'TS 24.301・TS 29.272',col:B},{s:'TS 24.501・TS 29.511',col:G}]],
    k:seg(u,.8,9)*5,rowH:66,size:20,hsize:22,col:IC,hdrH:52,hl:u>9.6?[[3,-1,GOLD]]:[]});
  pill('どちらも、網が尋ねて、台帳に照会する',640,560,IC,{size:22,a:seg(u,9.8,10.6)});
  },'cool');
cap(.5,6.6,'4Gも5Gも、網が尋ねて、台帳に照会する。呼び名と道が違う。');
cap(7,12.5,'照会の道は、4GがS13、5GがN17。規格もそれぞれ別。');
ev(1,'tick');ev(3.2,'tick');ev(5.4,'tick');ev(7.6,'tick');ev(9.8,'ok');

// ============================================================ 6. ホワイト・グレー・ブラック、そして方針
scene(16,'三つの区分と、運用の方針',TAG,(u,d,t)=>{K.bg('world',t,{dim:.45});
  const a1=seg(u,.2,.8);
  K.db(190,330,{s:1.2,label:'EIR',sub:'機器識別台帳',col:IW.eir,a:a1});
  const Y=[185,330,475],C=[GREEN,GOLD,RED],N=['ホワイト','グレー','ブラック'],R=['Attach Accept（継続）','Attach Accept（継続・監視）','Attach Reject（拒否）'],W=['許可','監視','拒否'];
  Y.forEach((y,i)=>{const s0=1.2+i*1.6;
    K.link([[260,330],[300,330],[300,y],[520,y]],C[i],{k:seg(u,s0,s0+.9),arrow:1,a:a1});
    K.node(640,y,230,70,N[i],{col:C[i],sub:W[i],led:C[i],a:seg(u,s0+.5,s0+1.2),hit:seg(u,s0+.8,s0+1.5)});
    K.link([[755,y],[850,y]],C[i],{k:seg(u,s0+1,s0+1.5),arrow:1,a:seg(u,s0+1,s0+1.5)});
    pill(R[i],1050,y,C[i],{size:17,a:seg(u,s0+1.3,s0+1.9)})});
  txt('4G の Attach の場合',1050,120,17,DIM,{a:seg(u,2,2.6)});
  const z=seg(u,9.6,10.2);
  K.zone(60,545,1160,140,'リストの運用は、事業者や国の方針で決まる',GOLD,{a:z,fill:'rgba(240,200,120,.05)'});
  pill('盗難端末のブラックリストを共有する国もある',380,620,GOLD,{size:19,a:seg(u,10.6,11.2)});
  pill('EIR照会そのものを行わない網もある',920,620,GOLD,{size:19,a:seg(u,12,12.6)});
  },'cool');
cap(.5,5.5,'台帳の答えは、ホワイト、グレー、ブラックの三つ。');
cap(5.8,10.8,'ホワイトは許可、グレーは監視、ブラックは拒否。');
cap(11.2,15.7,'ただし、その運用は事業者や国の方針しだい。');
ev(1.4,'tick');ev(3,'tick');ev(4.6,'no');ev(10,'ping');ev(10.8,'tick');ev(12.2,'tick');

// ============================================================ 7. ログを読む（1）：原因ではない行
scene(15,'ログを読む：ここまでは原因ではない',TAG,(u,d,t)=>{K.bg('desk',t,{dim:.3});
  K.console(50,84,1180,300,IW_LOG,seg(u,.6,8.4)*5,{title:'MME のログ（試験用の値・一部伏せ字）',size:16,t});
  const k=seg(u,1.3,1.8)+seg(u,2.9,3.4)+seg(u,4.4,4.9)+seg(u,5.9,6.4)+seg(u,7.4,7.9);
  K.checklist(70,420,1100,['入口：Attach の要求が届いただけ。原因はまだ決まらない','認証は成功：SIMは正当。SIMの故障や鍵の不一致は消える','IMEISV を受け取れた：ここまでは失敗していない','加入者データの取得も成功：契約・回線の側は除外できる','ECR を送っただけ：結果は、まだ分からない'],k,{rowH:46,col:IC});
  iw_note('架空の 1 件の例（PLMN は試験用の値）')},'tense');
cap(.5,6,'まず、拒否に至る手前の行から読みます。');
cap(6.4,11,'認証も、加入者データの取得も、成功しています。');
cap(11.4,14.6,'SIMや契約の疑いは、ここで消える。');
ev(1,'tick');ev(2.9,'ok');ev(4.4,'ok');ev(5.9,'ok');ev(7.4,'tick');

// ============================================================ 8. ログを読む（2）：決め手の 1 行
scene(16,'ログを読む：決め手の1行',TAG,(u,d,t)=>{K.bg('desk',t,{dim:.3});
  const zk=seg(u,1.6,3.2)-seg(u,8,9.4);
  K.camTo(zk,[640,360,1],[490,290,1.45],()=>{
    K.console(50,84,1180,300,IW_LOG,5+seg(u,.4,1.2)+seg(u,9.6,10.4)+seg(u,11.6,12.4),{title:'MME のログ（試験用の値・一部伏せ字）',size:16,t,hl:u>1.2?(u>9.6?[5,6]:5):null,hlc:u>9.6?GOLD:GOLD})});
  // カメラの外：寄っている間の札
  const p1=seg(u,3.4,4)*(1-seg(u,8,8.6));
  pill('照会は成功（Result）。でも、判定がブラック',640,600,GOLD,{size:22,a:p1});
  K.stamp('ブラック',1040,500,RED,seg(u,5,5.6),{size:34,fade:seg(u,7.4,8)});
  // 引いたあと：行の役割の表
  const ta=seg(u,8.4,9);
  K.table(50,425,{cols:[{label:'行',w:230},{label:'役',w:140,al:'c'},{label:'読み方',w:780}],
    rows:[['ECA（EIRの応答）',{s:'決め手',col:GOLD},'Resultは成功。でも Equipment-Status が BLACKLISTED'],
          ['Attach Reject',{s:'症状',col:RED},'emm-cause=6（Illegal ME）。端末側と見当はつく'],
          ['UE Context Release',{s:'後始末',col:DIM},'原因ではない']],
    k:seg(u,9,12.4)*3,rowH:62,size:19,col:GOLD,hdrH:44,a:ta});
  iw_note('架空の 1 件の例')},'tense');
cap(.5,4.6,'決め手は、EIRの応答の1行です。');
cap(4.8,9.8,'照会は成功でも、判定がブラックなら、拒否される。');
cap(10,14.6,'Attach Rejectは症状、Releaseは後始末。原因ではない。');
ev(1.2,'tick');ev(5,'big');ev(9.2,'tick');ev(11,'no');ev(12.6,'tick');

// ============================================================ 9. 次に確かめること
scene(13,'次に、確かめること',TAG,(u,d,t)=>{K.bg('grid',t);
  const a1=seg(u,.2,.8);
  K.tcu(190,230,{s:1.05,label:'車載モジュール',a:a1});
  K.doc(560,230,{s:1.05,label:'MME のログ',lines:5,a:a1});
  K.operator(1010,230,{s:1.05,label:'事業者の窓口',sub:'運用窓口',a:seg(u,4.6,5.2)});
  K.link([[260,230],[480,230]],IC,{k:seg(u,1.2,2.2),arrow:1,a:seg(u,1.2,1.6)});
  pill('*#06# または AT+CGSN=1',375,176,IC,{size:17,a:seg(u,1.6,2.2)});
  pill('先頭14桁は、一致する？',560,330,GOLD,{size:19,a:seg(u,2.6,3.2)});
  K.link([[640,230],[930,230]],GOLD,{k:seg(u,5.2,6.2),arrow:1,a:seg(u,5.2,5.6)});
  pill('登録の事実と理由、解除の手順',790,176,GOLD,{size:17,a:seg(u,5.8,6.4)});
  const cur=seg(u,1,1.6)+seg(u,4.2,4.8)+seg(u,8,8.6);
  K.steps(640,500,1100,[{label:['端末の IMEI','を読む'],sub:'ログと見比べる'},{label:['事業者に','確認する'],sub:'登録と解除'},{label:['TACで','集計する'],sub:'ほかの車両も'}],cur,{t});
  iw_note()},'cool');
cap(.5,5.2,'端末のIMEIを読み、ログの先頭14桁と見比べる。');
cap(5.4,9.4,'登録の理由や解除の手順は、事業者に確認。');
cap(9.6,12.6,'同じTACの他の車両も、見ておく。');
ev(1.2,'tick');ev(2.8,'ping');ev(5.2,'whoosh');ev(8.2,'tick');

// ============================================================ 10. TAC 単位で切り分ける
scene(15,'TAC単位で切り分ける',TAG,(u,d,t)=>{K.bg('grid',t);
  const D=K.digits(640,170,'00123456000000',[{n:8,label:'TAC',sub:'先頭8桁',col:IC},{n:6,label:'SNR',sub:'伏せて渡す',col:DIM}],{k:seg(u,.5,3.5)*2,mask:[8,9,10,11,12,13],cell:48});
  const sp=K.split(seg(u,3.6,4.2),{y0:300,y1:670,lt:'TACごとに、拒否を数える',rt:'SVNごとに、拒否を数える',lc:IC,rc:GOLD});
  const L=sp[0],R=sp[1];
  K.bars(L[0]+30,L[1]+20,L[2]-60,170,[{label:'TAC ア',v:.9,col:RED},{label:'TAC イ',v:.18,col:DIM},{label:'TAC ウ',v:.12,col:DIM}],seg(u,4.6,7),{demo:true,a:seg(u,4.4,5)});
  K.bars(R[0]+30,R[1]+20,R[2]-60,170,[{label:'SVN 甲',v:.12,col:DIM},{label:'SVN 乙',v:.85,col:RED},{label:'SVN 丙',v:.15,col:DIM}],seg(u,8.4,10.8),{demo:true,a:seg(u,8,8.6)});
  pill('偏る → 機種・FWを疑う',L[0]+L[2]/2,L[1]+L[3]-30,IC,{size:18,a:seg(u,7.4,8)});
  pill('偏る → FW版を疑う',R[0]+R[2]/2,R[1]+R[3]-30,GOLD,{size:18,a:seg(u,11,11.6)});
  },'cool');
cap(.5,5.8,'ログのIMEIは、先頭8桁のTACで数える。');
cap(6.2,10,'同じTACに偏れば、機種やFWを疑う。');
cap(10.4,14.6,'FW更新のあとは、IMEISVのSVN別に数える。');
ev(1,'tick');ev(2.2,'tick');ev(5.4,'up');ev(8.6,'up');ev(11,'ok');

// ============================================================ 11. 落とし穴：複数SIM
scene(13,'落とし穴：複数SIMの端末',TAG,(u,d,t)=>{K.bg('desk',t,{dim:.3});
  const a1=seg(u,.2,.8);
  K.phone(150,330,{s:1.2,label:'複数SIM端末',a:a1});
  [['スロット 1',230,IC],['スロット 2',440,GOLD]].forEach((s,i)=>{const t0=1+i*.9;
    K.sim(330,s[1],{s:.6,a:seg(u,t0,t0+.6)});txt(s[0],330,s[1]+46,16,s[2],{w:700,a:seg(u,t0,t0+.6)});
    K.link([[385,s[1]],[470,s[1]]],s[2],{k:seg(u,t0+.4,t0+1),arrow:1,a:seg(u,t0+.4,t0+.8)});
    pill('IMEI '+(i+1),540,s[1],s[2],{size:19,a:seg(u,t0+.8,t0+1.4)})});
  const z=seg(u,4.2,4.8);
  txt('台帳に、IMEIが1つだけだと',930,160,21,RED,{w:700,a:z*(1-seg(u,7.6,8.2))});
  K.table(780,200,{cols:[{label:'台帳',w:300}],rows:[['端末の IMEI']],k:1,rowH:56,size:20,col:RED,a:z*(1-seg(u,7.6,8.2))});
  K.badge('?',930,340,RED,{r:24,fill:1,a:seg(u,5.4,6)*(1-seg(u,7.6,8.2))});
  pill('どちらのスロットか、分からない',930,400,RED,{size:18,a:seg(u,6,6.6)*(1-seg(u,7.6,8.2))});
  const g=seg(u,8.2,8.8);
  txt('IMEIとスロット番号を、一緒に記録',930,160,21,GREEN,{w:700,a:g});
  K.table(780,200,{cols:[{label:'スロット',w:130},{label:'IMEI',w:200}],rows:[['1','IMEI 1'],['2','IMEI 2']],k:seg(u,8.6,10.4)*2,rowH:56,size:20,col:GREEN,a:g});
  iw_note('IMEI の表記は、説明用')},'cool');
cap(.5,6.4,'複数SIM端末は、スロットごとにIMEIを持つのが一般的。');
cap(6.8,12.4,'台帳には、スロット番号との対応も一緒に残す。');
ev(1,'tick');ev(1.9,'tick');ev(5.4,'no');ev(8.6,'ok');

// ============================================================ 12. 落とし穴：SIMなしの緊急通報、書き換え
scene(14,'落とし穴：緊急通報と書き換え',TAG,(u,d,t)=>{K.bg('grid',t);
  const sp=K.split(seg(u,0,.6),{lt:'SIMなしの緊急通報',rt:'IMEIの保護と書き換え',lc:RED,rc:GREEN,y0:92,y1:680});
  const L=sp[0],R=sp[1],lx=L[0]+L[2]/2,rx=R[0]+R[2]/2;
  K.phone(lx-120,300,{s:1,label:'端末',a:seg(u,.8,1.4)});
  K.sim(lx+90,300,{s:.8,label:'SIM なし',on:0,a:seg(u,1.2,1.8)});K.cross(lx+90,300,34,RED,seg(u,1.8,2.3));
  pill('IMSIがないので、IMEIが識別に使われる',lx,440,RED,{size:18,a:seg(u,3,3.6)});
  pill('制限付きのサービス',lx,495,RED,{size:19,a:seg(u,4.2,4.8)});
  pill('緊急通報はできる ≠ 通常の通信ができる',lx,590,GOLD,{size:18,a:seg(u,5.4,6)});
  K.shield(rx,290,{s:1.1,mark:'lock',label:'IMEI',a:seg(u,6.6,7.2)});
  pill('改ざんに耐える保護（TS 22.016）',rx,420,GREEN,{size:18,a:seg(u,7.4,8)});
  pill('書き換えは、多くの国で違法になり得る',rx,490,GOLD,{size:18,a:seg(u,9,9.6)});
  pill('関わるなら、法務や規制の担当に確認',rx,560,GOLD,{size:18,a:seg(u,10.2,10.8)});
  },'tense');
cap(.5,6.2,'SIMがなくても、緊急通報はできる国が多い。通常の通信とは別。');
cap(6.6,12.8,'IMEIは改ざんに耐える保護が要る。書き換えは法務に確認。');
ev(1.8,'no');ev(3,'tick');ev(7,'ok');ev(9,'alarm');

// ============================================================ 13. まとめ
scene(9,'',TAG,(u,d,t)=>{K.bg('grid',t);
  K.recap(u,['網が尋ねてIMEI／PEIを受け取り、EIRに照会','区分の運用は、事業者や国の方針しだい','照会が成功でも、判定がブラックなら拒否','拒否はTACで集計。偏れば機種・FWを疑う'],{col:IC});
},'bright');
cap(.5,8.5,'尋ねて、照会して、区分で決まる。拒否は、TACで切り分ける。');

// ============================================================ 14. しめ
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'尋ねて、照会して、切り分ける','IMEIとネットワーク'),'bright');
cap(.5,7.5,'SIMが正常でも、端末の番号で弾かれることがある。');
cap(8,13.5,'ログの1行を、順に読んでいこう。');ev(.6,'ding');
