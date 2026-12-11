// ネットワークの骨格 — 端末・無線・コアの三層（通信の講義室 CHAPTER 02）
// 筋：1 台の IoT 端末を追う。三層の骨格 → 世代ごとの名札 → 仕様書の番号 → つながるまでの手順 → つまずき
const TAG=['NET SKELETON','#D9B84A'];
const NSC='#D9B84A';
const NS_G=['#9FB3D9','#7FA8F5','#8FD3A6'];           // 3G / 4G / 5G の色
const NS_GN=['3G（UMTS）','4G（EPS）','5G（5GS）'];
// 役割ごとの名札（3G / 4G / 5G）。講義の対応表のとおり
const NS_ROLES=[
  {role:'基地局',n:['NodeB','eNodeB','gNB']},
  {role:'在圏管理・シグナリング',n:['MSC/VLR・SGSN','MME','AMF']},
  {role:'ユーザーデータ転送',n:['GGSN','S-GW／P-GW','UPF']},
  {role:'加入者データベース',n:['HLR','HSS','UDM']}];

// 三層の囲み（左から 端末・RAN・コア）。y0 は上、h は高さ
function ns_zones(u,y0,h,a){a=a??1;
  K.zone(40,y0,250,h,'端末',BLUE,{a:a*seg(u,.3,.9)});
  K.zone(320,y0,300,h,'無線アクセス網（RAN）',TEAL,{a:a*seg(u,2,2.6),tabW:290});
  K.zone(650,y0,590,h,'コア網',NSC,{a:a*seg(u,4,4.6)})}
// 名札つきの席（点線の席に、名札が 1 枚）。sx は名札の横の幅の倍率（めくる動き）
function ns_slot(px,py,w,role,name,col,a,o){o=o||{};const h=92,p=o.p||0;
  rr(px-w/2,py-h/2,w,h,14,{stroke:o.hl?NSC:DIM,lw:o.hl?3:2,dash:[7,6],a:a,glow:o.hl?NSC:null});
  txt(role,px-w/2+14,py-h/2+19,15,DIM,{al:'left',w:700,a});
  const c=p>=.5?col:(o.oldCol||col);
  rr(px-w/2+12,py-12,w-24,52,12,{fill:'rgba(8,16,30,.96)',stroke:c,lw:2.5,a,glow:c,blur:14});
  const nm=(s,al,dy)=>{if(al<=0)return;const z=Math.min(24,(w-52)/tw(s,24,800)*24);txt(s,px,py+14+dy,z,INK,{w:800,a:a*al})};
  if(p>0&&p<1&&o.old){nm(o.old,1-p*2,-p*14);nm(name,p*2-1,(1-p)*14)}else nm(name,1,0)}
// 層の間をつなぐ線（骨格）
function ns_links(u,t,a,from){const k=seg(u,from,from+1.4);
  K.link([[220,350],[405,350]],BLUE,{k:k,a:a,flow:t});
  K.link([[515,350],[700,350]],TEAL,{k:seg(u,from+.8,from+2),a:a,flow:t});
  K.link([[700,255],[700,455]],NSC,{k:seg(u,from+1.6,from+2.4),a:a,dim:1})}
// 骨格の席の位置
const NS_SL=[[460,440],[945,255],[945,355],[945,455]];

// ============================================================ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('grid',t);
  K.tcu(220,470,{s:1.2,a:seg(u,.2,.8)});K.cell(640,470,{s:1.2,a:seg(u,.4,1)});K.server(1060,470,{s:1.2,a:seg(u,.6,1.2),t});
  K.rings(640,430,t,TEAL,{a:seg(u,1.2,2),clip:[590,420,100,100]});
  K.link([[300,470],[560,470]],BLUE,{k:seg(u,1.4,2.6),arrow:1,flow:t});K.link([[720,470],[980,470]],NSC,{k:seg(u,2.2,3.6),arrow:1,flow:t});
  title('ネットワークの骨格','端末・無線・コアの三層',seg(u,.4,1.4),{y:230,size:76,k:'通信の講義室 第2章',kc:NSC})},'bright');
cap(.8,5.6,'端末、無線、コア。この三層の骨格を、世代をこえてつかみます。');ev(.5,'ping');ev(2.4,'whoosh');

// ============================================================ 2. つかみ（会議で迷子）
scene(15,'「コア側」と言われても',TAG,(u,d,t)=>{K.bg('world',t,{dim:.25});
  K.operator(190,430,{s:1.3,label:'あなた',a:seg(u,.2,.8)});K.operator(1090,430,{s:1.3,label:'海外のMNO',col:GOLD,a:seg(u,.5,1.1)});
  // 相手の言葉
  const b=seg(u,1.6,2.4);
  rr(780,230,330,86,18,{fill:'rgba(8,16,30,.94)',stroke:GOLD,lw:2.5,a:b,glow:GOLD,blur:14});
  txt('「コア側で見てください」',945,273,22,INK,{w:800,a:b});
  K.link([[1060,330],[1030,316]],GOLD,{a:b});
  // 3 つの世代の「コア」が、頭に浮かぶ
  const G=[['3G',NS_G[0],400],['4G',NS_G[1],540],['5G',NS_G[2],680]];
  G.forEach((g,i)=>{const a=seg(u,5+i*.7,5.6+i*.7),dy=(1-a)*20+Math.sin(t*2+i)*4;
    circ(g[2],250+dy,50,g[1],{stroke:1,lw:3,a,glow:g[1]});txt(g[0],g[2],250+dy,34,g[1],{w:900,a})});
  const q=seg(u,8,8.8);K.badge('?',540,170,RED,{r:24,fill:1,a:q});
  pill('どの世代の話？',540,360,GOLD,{size:24,a:seg(u,8.8,9.6)});
  K.lower('会議で迷子にならないために','対応表を、頭に入れておく',seg(u,11,11.8))},'cool');
cap(.5,5.2,'海外の通信事業者との会議。相手が「コア側」と言いました。');
cap(5.6,10,'でも、3Gの話か、4Gか、5Gか。それで中身が変わります。');
cap(10.6,14.6,'対応表を、頭に入れておきましょう。');ev(2,'ping');ev(5.2,'tick');ev(5.9,'tick');ev(6.6,'tick');ev(8.2,'blip');

// ============================================================ 3. 三層の骨格
scene(17,'どの世代も、三層',TAG,(u,d,t)=>{K.bg('grid',t);
  ns_zones(u,170,360);
  K.tcu(165,350,{s:.9,label:'IoT端末',sub:'UE',a:seg(u,.8,1.4)});
  K.cell(460,320,{s:.9,label:'基地局',a:seg(u,2.6,3.2)});
  const nn=[['在圏管理','シグナリング','operator'],['データ転送','ユーザーデータ','router'],['加入者DB','加入者データベース','db']];
  nn.forEach((n,i)=>K.node(945,255+i*100,300,76,n[0],{icon:n[2],sub:n[1],col:NSC,a:seg(u,4.8+i*.5,5.4+i*.5)}));
  ns_links(u,t,1,5.2);
  K.rings(460,320,t,TEAL,{a:seg(u,3.4,4),n:2,max:70,clip:[400,265,120,130]});
  // 1 つのデータが、三層を渡る
  const p=seg(u,9,13);if(p>0&&p<1){const pts=[[165,350],[460,350],[700,350],[700,355],[800,355]];const q=along(pts,ease(p));circ(q[0],q[1],9,GOLD2,{glow:GOLD2,blur:22});circ(q[0],q[1],4,'#fff')}
  if(u>13){K.burst(800,355,seg(u,13,13.8),NSC,{r:50})}
  txt('どの世代も、構造は同じ',640,585,26,GOLD2,{w:900,a:seg(u,9.6,10.4)});
  txt('世代が変わると、登場人物の名前が変わる',640,630,22,INK,{w:700,a:seg(u,14,14.8)});
  },'cool');
cap(.5,5.4,'まず端末。次に、電波を受ける無線アクセス網（RAN）。');
cap(5.8,10.6,'その奥が、管理とデータ転送と台帳を持つ、コア網です。');
cap(11,16.4,'どの世代も、三層は同じ。変わるのは名前です。');ev(1,'tick');ev(2.8,'tick');ev(5,'tick');ev(5.6,'tick');ev(6.2,'tick');ev(13.2,'ding');

// ============================================================ 4. 名札が入れかわる
scene(20,'席は同じ、名札が入れかわる',TAG,(u,d,t)=>{K.bg('grid',t);
  ns_zones(u,170,360,1);
  K.tcu(165,350,{s:.9,label:'IoT端末',a:seg(u,.2,.8)});K.cell(460,290,{s:.8,a:seg(u,.2,.8)});
  ns_links(u,t,1,.4);
  // 世代の選択
  const g=u<7?0:(u<13?1:2);
  NS_GN.forEach((s,i)=>{const px=430+i*210,on=i===g;rr(px-92,92,184,44,22,{fill:on?NS_G[i]:'rgba(8,16,30,.9)',stroke:NS_G[i],lw:2.5,a:seg(u,.3,.9),glow:on?NS_G[i]:null});
    txt(s,px,115,21,on?'#0b1220':NS_G[i],{w:900,a:seg(u,.3,.9)})});
  NS_ROLES.forEach((r,i)=>{const P=NS_SL[i],ap=seg(u,1+i*.5,1.6+i*.5);
    const f1=seg(u,6.8+i*.25,7.6+i*.25),f2=seg(u,12.6+i*.25,13.4+i*.25);
    const gi=f2>0?2:(f1>0?1:0),old=f2>0?r.n[1]:r.n[0],oc=f2>0?NS_G[1]:NS_G[0],p=f2>0?f2:f1;
    const flipping=(f1>0&&f1<1)||(f2>0&&f2<1);
    ns_slot(P[0],P[1],i===0?250:330,r.role,r.n[gi],NS_G[gi],ap,{hl:flipping,p:p,old:old,oldCol:oc})});
  const f=seg(u,16,16.8);
  txt('席（役割）は、そのまま',640,580,24,GOLD2,{w:800,a:f});
  txt('名札だけが、世代ごとに入れかわる',640,625,24,INK,{w:800,a:seg(u,16.8,17.6)})
  },'cool');
cap(.5,6.6,'3G。NodeB、MSC/VLRとSGSN、GGSN、HLR。');
cap(6.8,12.4,'4Gでは、eNodeB、MME、S-GWとP-GW、そしてHSS。');
cap(12.8,18.4,'5Gでは、gNB、AMF、UPF、UDM。席は同じで、名札だけ変わります。');
ev(1.2,'tick');ev(2.2,'tick');ev(3.2,'tick');ev(7,'whoosh');ev(7.8,'tick');ev(12.8,'whoosh');ev(13.6,'tick');ev(16.2,'ding');

// ============================================================ 5. 音声と SMS の名札
scene(16,'音声とSMSの名札',TAG,(u,d,t)=>{K.bg('paper',t);
  const rows=NS_ROLES.map(r=>[r.role].concat(r.n)).concat([['音声の主役','MSC（回線交換）','IMS（VoLTE）','IMS（VoNR）'],['SMSの中核','SMSC（MAP経由）','SMSC（SGs/IMS経由）','SMSF＋SMSC']]);
  const cur=u<2?0:Math.min(6,(u-2)*1.6);
  const T=K.table(150,140,{cols:[{label:'役割',w:230},{label:NS_GN[0],w:290},{label:NS_GN[1],w:290},{label:NS_GN[2],w:290}],rows:rows,
    k:seg(u,.4,3.6)*6,rowH:62,hdrH:48,size:19,hsize:19,col:NSC,hl:u>7?[[4,-1,NS_G[1]]].concat(u>11?[[5,-1,NS_G[2]]]:[]):[]});
  const a1=seg(u,7,7.8),a2=seg(u,11,11.8);
  K.phone(78,T.rowY(4),{s:.6,bars:4,a:a1});K.mail(78,T.rowY(5),{s:.6,a:a2});
  if(u>7)pill('回線交換 → IMS',640,610,GOLD,{size:20,a:a1*(1-seg(u,10.6,11))});
  if(u>11)pill('SMSの経路も、世代ごと',640,610,GOLD,{size:20,a:a2});
  },'cool');
cap(.5,6.4,'ここまでが、基地局・管理・データ転送・台帳の対応表です。');
cap(6.8,11.2,'音声の主役は、回線交換のMSCから、IMSに移ります。');
cap(11.6,15.6,'SMSも、経由する道が世代で変わります。');ev(1.4,'tick');ev(2.4,'tick');ev(3.4,'tick');ev(7.4,'ping');ev(11.4,'ping');

// ============================================================ 6. 仕様書の番号
scene(14,'仕様書の番号の引き方',TAG,(u,d,t)=>{K.bg('paper',t);
  // 小さな骨格
  K.tcu(130,400,{s:.8,label:'端末',a:seg(u,.2,.8)});K.cell(360,400,{s:.8,label:'基地局',a:seg(u,.2,.8)});
  K.zone(560,230,660,330,'コア網',NSC,{a:seg(u,.2,.8)});
  const P={m:[740,330],d:[1060,330],g:[900,480]};
  K.node(P.m[0],P.m[1],200,66,'在圏管理',{icon:'operator',col:NSC,a:seg(u,.6,1.2)});K.node(P.d[0],P.d[1],200,66,'加入者DB',{icon:'db',col:NSC,a:seg(u,.6,1.2)});K.node(P.g[0],P.g[1],200,66,'データ転送',{icon:'router',col:NSC,a:seg(u,.6,1.2)});
  K.link([[210,400],[290,400]],BLUE,{a:seg(u,.6,1.2)});K.link([[430,400],[480,400],[480,330],[640,330]],TEAL,{a:seg(u,.6,1.2)});
  K.link([[840,330],[960,330]],NSC,{dim:1,a:seg(u,.6,1.2)});K.link([[780,363],[860,447]],NSC,{dim:1,a:seg(u,.6,1.2)});K.link([[1020,363],[940,447]],NSC,{dim:1,a:seg(u,.6,1.2)});
  // 23：全体の図
  const a23=seg(u,1.8,2.6)*(1-seg(u,6.4,6.8)*.6);
  rr(40,170,1200,420,22,{stroke:GOLD,lw:3,dash:[10,8],a:a23*(1-seg(u,5.4,6)*.7),glow:GOLD});
  pill('23シリーズ ＝ アーキテクチャ',640,140,GOLD,{size:22,a:seg(u,1.8,2.6)});
  // 24：端末とのやりとり
  const a24=seg(u,5.6,6.4);
  K.link([[130,350],[130,300],[740,300],[740,290]],BLUE,{k:seg(u,5.6,7),a:a24,arrow:1,lw:4});
  pill('24シリーズ ＝ 端末とのプロトコル',420,255,BLUE,{size:20,a:a24});
  // 29：網内
  const a29=seg(u,8.8,9.6);
  [[[840,330],[960,330]],[[780,363],[860,447]],[[1020,363],[940,447]]].forEach(l=>K.link(l,GREEN,{k:seg(u,8.8,10),a:a29,lw:4.5}));
  pill('29シリーズ ＝ 網内のインターフェース',900,605,GREEN,{size:20,a:a29});
  // 4G と 5G
  const a3=seg(u,11,11.8);
  pill('4G：3GPP TS 23.401（EPS）',420,640,NS_G[1],{size:18,a:a3});pill('5G：3GPP TS 23.501（5GS）',940,640,NS_G[2],{size:18,a:a3})
  },'cool');
cap(.5,5.2,'仕様書は、番号の系列で引きます。23シリーズは、全体の設計図。');
cap(5.6,8.8,'24は、端末とのプロトコル。');
cap(9,12.6,'29は、網の内側の、装置どうしの約束です。');
ev(2,'ping');ev(5.8,'ping');ev(9,'ping');ev(11.2,'tick');

// ============================================================ 7. Attach ①② 名乗る、確かめる
const ns_s1=K.seq({x0:100,x1:1180,y0:92,y1:684,num:false,rowH:100,actors:[
  {id:'u',label:'IoT端末',sub:'UE',col:BLUE,icon:'tcu'},
  {id:'m',label:'MME',sub:'管制',col:NSC,icon:'operator'},
  {id:'h',label:'HSS',sub:'加入者DB',col:'#F28FB3',icon:'db'}],
 msgs:[
  {t:1.2,from:'u',to:'m',label:'① RRC接続＋Attach Request',note:'IMSIかGUTIで「私は誰か」'},
  {t:4.2,from:'m',to:'h',label:'② AIR',note:'S6a：認証ベクタを取る'},
  {t:6.2,from:'h',to:'m',label:'AIA',dash:true},
  {t:8,from:'m',to:'h',label:'ULR',note:'S6a：在圏を更新'},
  {t:10,from:'h',to:'m',label:'ULA',dash:true,note:'Result-Code が最重要'}]});
scene(17,'通信の入口 ＝ 名乗って、確かめる',TAG,(u,d,t)=>{K.bg('grid',t);ns_s1.draw(u,1,{});
  const f=seg(u,12,12.8);if(f>0){const y=ns_s1.my(4);rr(ns_s1.ax('m')-90,y-34,ns_s1.ax('h')-ns_s1.ax('m')+180,68,14,{stroke:GOLD,lw:3,glow:GOLD,a:f});pill('ここを必ず見る',(ns_s1.ax('m')+ns_s1.ax('h'))/2,y+62,GOLD,{size:19,a:f})}
  },'cool');
cap(.5,6.6,'①電源が入る。端末は無線をつなぎ、IMSIかGUTIで名乗ります。');
cap(7,11.6,'②MMEはHSSから認証ベクタを取り、在圏を更新します。');
cap(12,16.4,'ULAのResult-Codeが、いちばん大事な確認点です。');ev(1.2,'up');ev(4.2,'up');ev(6.2,'dn');ev(8,'up');ev(10,'dn');ev(12.2,'ping');

// ============================================================ 8. Attach ③④⑤ 道をつくる
const ns_s2=K.seq({x0:80,x1:1200,y0:92,y1:684,num:false,rowH:94,actors:[
  {id:'u',label:'IoT端末',sub:'UE',col:BLUE,icon:'tcu'},
  {id:'m',label:'MME',sub:'管制',col:NSC,icon:'operator'},
  {id:'s',label:'S-GW',sub:'データ転送',col:TEAL,icon:'router'},
  {id:'p',label:'P-GW',sub:'データ転送',col:GREEN,icon:'gear'}],
 msgs:[
  {t:1,from:'m',to:'s',label:'③ Create Session Request',note:'GTP-C・P-GWへ向けて'},
  {t:3,from:'s',to:'p',label:'Create Session Request',note:'APN・QoS・課金特性'},
  {t:5,from:'p',to:'p',label:'IPアドレスを払い出す'},
  {t:7,from:'p',to:'s',label:'④ Create Session Response',dash:true,note:'GTP-Uトンネル（TEID）'},
  {t:9,from:'s',to:'m',label:'Create Session Response',dash:true,note:'ベアラ確立'},
  {t:11,from:'m',to:'u',label:'⑤ Attach Accept',dash:true,note:'登録完了＋IPアドレス'}]});
scene(17,'通信の道をつくる',TAG,(u,d,t)=>{K.bg('grid',t);ns_s2.draw(u,1,{});
  },'cool');
cap(.5,5.6,'③MMEは、S-GW経由でP-GWに、セッションの作成を求めます。');
cap(6,10.6,'④P-GWがIPアドレスを払い出し、トンネルが張られます。');
cap(11,16.4,'⑤端末に、登録完了とIPアドレスが届きます。');ev(1,'up');ev(3,'up');ev(5.2,'ok');ev(7,'dn');ev(9,'dn');ev(11,'ding');

// ============================================================ 9. 疎通
function ns_chain(u,t,o){o=o||{};const Y=o.y||400,A=o.a??1,X={u:150,e:420,s:680,p:940,n:1150};
  K.tcu(X.u,Y,{s:.9,label:'IoT端末',a:A});K.cell(X.e,Y,{s:.9,label:'基地局',a:A});K.router(X.s,Y,{s:.9,label:'S-GW',a:A,t});K.gear(X.p,Y,{s:.9,label:'P-GW',a:A,rot:t});K.cloud(X.n,Y,{s:.8,label:'インターネット',a:A});
  return X}
scene(15,'つながった ＝ データが流れる',TAG,(u,d,t)=>{K.bg('grid',t);
  const k=clamp(seg(u,2.4,4)-seg(u,8,9.4));
  K.camTo(k,[640,360,1],[700,340,1.3],()=>{
    const X=ns_chain(u,t,{y:330});
    const P=[[X.u+58,330],[X.e-58,330]],Q=[[X.e+58,330],[X.s-58,330],[X.s+58,330],[X.p-58,330]],R=[[X.p+58,330],[X.n-80,330]];
    K.link(P,BLUE,{k:seg(u,.4,1.2)});
    // トンネル
    pipe([[X.e+58,330],[X.p-58,330]],seg(u,1.2,2.6),GREEN,{flow:t});K.link(R,NSC,{k:seg(u,1.2,2)});
    pill('GTP-Uトンネル（TEID）',(X.e+X.p)/2,262,GREEN,{size:18,a:seg(u,2.4,3)});
    if(u>3.4){K.flowDots([[X.u,290],[X.e,290],[X.p,290],[X.n,290]],t,GOLD2,{n:6,speed:.2,a:seg(u,3.4,4)});K.flowDots([[X.n,370],[X.p,370],[X.e,370],[X.u,370]],t,TEAL,{n:6,speed:.2,a:seg(u,3.8,4.4)})}
    });
  // 端末の窓（固定）
  const a=seg(u,5,5.8);
  rr(130,500,470,92,14,{fill:'rgba(8,16,30,.94)',stroke:GREEN,lw:2.5,a,glow:GREEN,blur:12});
  txt('アンテナのピクトが立つ',365,532,22,INK,{w:800,a});txt('＋ IPアドレスを受けとった',365,568,20,GREEN,{w:800,a:a});
  const b=seg(u,9.6,10.4);txt('⑥ ユーザーデータ疎通（GTP-U）',640,120,26,NSC,{w:900,a:seg(u,4.6,5.2)});
  txt('理論上は、もう通信できる',900,546,22,GOLD2,{w:800,a:seg(u,7,7.8)});
  if(u>5){K.burst(365,548,seg(u,5,5.8),GREEN,{r:44})}
  txt('トンネルの両端の位置は、説明用のイメージ',1240,700,14,DIM,{al:'right',a:seg(u,2.4,3)});
  },'cool');
cap(.5,5.6,'⑥トンネルを通って、データが流れ出します。');
cap(6,10.6,'アンテナの表示が立ち、理論上は通信できます。');
cap(11,14.6,'ここまでが、Attachからの一連の流れです。');ev(1.4,'whoosh');ev(2.6,'ok');ev(5.2,'ping');ev(7.2,'tick');

// ============================================================ 10. 落とし穴：Attach は成功、データだけ流れない
scene(15,'落とし穴 ＝ Attachは成功、データだけ流れない',TAG,(u,d,t)=>{K.bg('room',t,{dim:.25});
  const X=ns_chain(u,t,{y:420});
  K.link([[X.u+58,420],[X.e-58,420]],BLUE,{});pipe([[X.e+58,420],[X.p-58,420]],1,GREEN,{});K.link([[X.p+58,420],[X.n-80,420]],NSC,{});
  // 制御の側は成功
  const c=seg(u,.6,1.4);K.node(X.s,200,170,64,'MME',{icon:'operator',col:NSC,sub:'管制',led:GREEN,a:c});
  K.link([[X.u,375],[X.u,200],[X.s-85,200]],BLUE,{a:c,arrow:1});
  pill('Attachは成功',X.s,128,GREEN,{size:19,a:seg(u,1.4,2)});
  // データは止まる
  const st=seg(u,3,4);
  if(u>3)K.flowDots([[X.u,382],[X.e,382],[(X.e+X.p)/2,382]],t,GOLD2,{n:3,speed:.25,a:st*(1-seg(u,5,5.4))});
  const sus=[['TEIDの不一致',(X.e+X.s)/2,GREEN],['ファイアウォール',X.p+100,RED],['P-GWより先',X.n-30,GOLD]];
  sus.forEach((s,i)=>{const a=seg(u,5+i*1.4,5.6+i*1.4);K.cross(s[1],420,30,RED,a);pill(s[0],s[1],510+(i%2)*60,s[2],{size:19,a})});
  K.stamp('流れない',X.n,300,RED,seg(u,4,4.8),{size:30,fade:seg(u,9,10)});
  pill('制御と転送は別物',640,650,GOLD,{size:26,a:seg(u,10.4,11.2)});
  txt('トンネルの両端の位置は、説明用のイメージ',1240,700,14,DIM,{al:'right',a:c});
  },'tense');
cap(.5,5.6,'Attachは成功なのに、データだけ流れない。');
cap(6,11,'TEIDの不一致、ファイアウォール、P-GWより先を疑います。');
cap(11.2,14.6,'制御と転送は、別物です。');ev(1.6,'ok');ev(4.2,'no');ev(5.6,'tick');ev(7,'tick');ev(8.4,'tick');ev(10.6,'ping');

// ============================================================ 11. 落とし穴：同じ「加入者DB」でも別物
scene(15,'落とし穴 ＝ 同じ役でも、別物',TAG,(u,d,t)=>{K.bg('paper',t);
  const D=[['HLR','3G',NS_G[0],300],['HSS','4G',NS_G[1],640],['UDM','5G',NS_G[2],980]];
  D.forEach((g,i)=>{const a=seg(u,.4+i*.5,1+i*.5);
    rr(g[3]-130,190,260,210,14,{stroke:NSC,lw:2,dash:[7,6],a});txt('加入者DB',g[3]-116,210,16,DIM,{al:'left',w:700,a});
    K.db(g[3],290,{s:1,label:g[0],sub:g[1],col:g[2],a});
    pill('挙動',g[3]-60,440,g[2],{size:18,a:seg(u,3.2+i*.5,3.8+i*.5)});pill('接続方式',g[3]+50,440,g[2],{size:18,a:seg(u,3.2+i*.5,3.8+i*.5)})});
  // 同じ役
  const e=seg(u,2.4,3);txt('役割は同じ ＝ 加入者データベース',640,100,24,NSC,{w:900,a:e});
  const n=seg(u,5,5.8);txt('≠',470,300,60,RED,{w:900,a:n});txt('≠',810,300,60,RED,{w:900,a:n});
  K.stamp('名前だけで決めつけない',640,510,RED,seg(u,6.4,7.2),{size:30,fade:seg(u,8.2,8.8)});
  K.operator(190,610,{s:.7,label:'あなた',a:seg(u,8.6,9.2)});
  rr(290,568,520,72,18,{fill:'rgba(8,16,30,.94)',stroke:GOLD,lw:2.5,a:seg(u,9,9.8),glow:GOLD,blur:12});
  txt('まず、どの世代の話かを確認する',550,604,24,INK,{w:800,a:seg(u,9,9.8)});
  },'tense');
cap(.5,5,'同じ「加入者DB」でも、HLR、HSS、UDMで別物です。');
cap(5.4,9.4,'挙動も、接続方式も、違います。');
cap(9.8,14.6,'「コア側」と言われたら、まず世代を確かめましょう。');ev(1,'tick');ev(1.5,'tick');ev(2,'tick');ev(5.2,'no');ev(6.6,'big');ev(9.2,'ding');

// ============================================================ 12. まとめ
scene(12,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});K.recap(u,['どの世代も、端末・RAN・コアの三層','席は同じで、名札が世代ごとに入れかわる','仕様書は、23・24・29の系列で引く','Attachから疎通まで。制御と転送は別物'],{col:NSC,t0:.6,step:1.4})},'bright');
cap(.5,5.6,'三層は同じ。変わるのは、名札です。');
cap(6,11.6,'番号の系列で仕様書を引き、制御と転送を分けて見ましょう。');ev(.8,'tick');ev(2.2,'tick');ev(3.6,'tick');ev(5,'ok');

// ============================================================ 13. しめ
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'名札が変わっても、骨格は同じ。','ネットワークの骨格：端末・無線・コアの三層'),'bright');
cap(.8,7,'名札が変わっても、骨格は同じです。迷子にならない目で、つぎへ。');ev(2,'big');
