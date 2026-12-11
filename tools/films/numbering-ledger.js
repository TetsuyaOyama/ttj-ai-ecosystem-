// 採番と台帳 — IMSI・MSISDN・ICCID・EID（通信の講義室 第22章）
// 筋：ICCID を変えたのに、SMS が旧い車両へ向かう 1 件。だれが番号を出し、どの台帳に載り、どこで突き合わせるか。
const TAG=['NUMBERING LEDGER','#5CC3C7'];
const NL_C='#5CC3C7';
const NL_N={imsi:NL_C,msisdn:BLUE,iccid:GOLD,eid:GREEN};

// 場面の右下の小さな注記
function nl_note(s,a){txt(s,1240,700,14,DIM,{al:'right',a})}
// 番号の名札
function nl_chip(px,py,name,col,a=1,w=150){rr(px-w/2,py-24,w,48,12,{fill:'rgba(8,16,30,.95)',stroke:col,lw:2.5,a,glow:col,blur:10});K.fit(name,px,py+1,w-24,22,col,{w:900,a})}
// 一言の帯
function nl_band(s,px,py,w,col,a=1,size=21){rr(px-w/2,py-26,w,52,12,{fill:'rgba(8,16,30,.94)',stroke:col,lw:2.5,a,glow:col,blur:10});K.fit(s,px,py+1,w-36,size,INK,{w:700,a})}
// 状態の図（y を変えて 2 場面で使う）
function nl_states(y){const L=['利用可能','予約','払い出し','割当','使用中','解約','再利用待ち'],S=['','','製造・生成へ','加入者へ','','',''],C=[GREEN,GOLD,BLUE,NL_C,GREEN,RED,GOLD];
  return K.states({nodes:L.map((s,i)=>({id:'n'+i,label:s,sub:S[i]||undefined,x:110+i*177,y,col:C[i],w:128})),edges:L.slice(1).map((s,i)=>({from:'n'+i,to:'n'+(i+1)}))})}
const NL_ST1=nl_states(330),NL_ST2=nl_states(190);

// ============================================================ 1 題
scene(6,'',TAG,(u,d,t)=>{K.bg('grid',t);const a=seg(u,.4,1.2);
  title('採番と台帳','IMSI・MSISDN・ICCID・EID',a,{y:200,size:84,k:'通信の講義室 第22章',kc:NL_C});
  K.db(640,540,{s:1.3,label:'台帳',a:seg(u,.8,1.6)});
  [['IMSI',NL_N.imsi,330],['MSISDN',NL_N.msisdn,520],['ICCID',NL_N.iccid,760],['EID',NL_N.eid,950]].forEach((n,i)=>{const e=seg(u,1.4+i*.45,2.2+i*.45);
    nl_chip(n[2],400,n[0],n[1],e,n[0]==='MSISDN'?170:140);K.link([[n[2],426],[640,490]],n[1],{k:e,a:e*.8});
    if(e>=1)K.flowDots([[n[2],426],[640,490]],t+i,n[1],{n:2,a:.8})});
},'bright');
cap(1,5.6,'番号がいくつも出てくる。だれが出し、どこに載るのか。');ev(.8,'ding');ev(2,'tick');ev(3,'tick');

// ============================================================ 2 つかみ：ICCID を変えたのに
scene(13,'ICCIDを変えたのに',TAG,(u,d,t)=>{K.bg('night',t,{ground:false});
  const a1=seg(u,.2,.8);
  K.tcu(240,450,{s:1.3,label:'旧車両',a:a1});K.tcu(1040,450,{s:1.3,label:'新車両',a:a1});
  const e=seg(u,1.2,2);nl_chip(1040,330,'ICCID：更新済み',GOLD,e,230);if(e>0)check(1190,330,26,GREEN,seg(u,2,2.5));
  K.cloud(640,190,{s:1.1,label:'サービス側',a:a1});
  const L1=[[620,260],[260,390]],L2=[[660,260],[1020,390]];
  K.link(L2,DIM,{dim:1,a:seg(u,2.4,3)});pill('届いてほしい先',800,352,DIM,{size:17,a:seg(u,2.6,3.2)});
  const m=seg(u,3.4,6.2);if(m>0&&m<1){const q=along(L1,ease(m));K.mail(q[0],q[1],{s:.7})}
  if(m>=1){K.mail(280,380,{s:.7,dot:true});K.burst(280,380,seg(u,6.2,7),RED,{r:60});K.stamp('旧車両へ',420,470,RED,seg(u,6.4,7.2),{size:30})}
  K.link(L1,RED,{k:seg(u,3.2,6.2),a:seg(u,3.2,3.6)*.8});
  const f=seg(u,8.6,9.4);if(f>0){nl_band('どこで、旧い値が使われたのか',640,610,640,GOLD,f,26)}
  nl_note('架空の 1 件の例',seg(u,1,1.6));
},'tense');
cap(.4,6.4,'ICCIDを変えたのに、SMSが旧い車両へ向かう。');cap(8.4,12.6,'どこで、旧い値が使われたのだろう。');ev(1.4,'ok');ev(3.4,'whoosh');ev(6.4,'no');

// ============================================================ 3 IMSI と電話番号は別の資源
scene(14,'IMSIと電話番号は、別の資源',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.1});
  const a1=seg(u,.3,1);
  rr(70,150,480,250,16,{fill:'rgba(8,16,30,.94)',stroke:NL_N.imsi,lw:3,a:a1,glow:NL_N.imsi,blur:14});
  txt('IMSI',310,200,40,NL_N.imsi,{w:900,a:a1});txt('加入契約を、網が識別する番号',310,262,21,INK,{w:700,a:a1});txt('MCC（3桁）・MNC（2桁か3桁）・MSIN',310,306,18,DIM,{w:600,a:a1});txt('全体で最大15桁',310,350,21,NL_N.imsi,{w:800,a:a1});
  const b1=seg(u,1.8,2.5);
  rr(730,150,480,250,16,{fill:'rgba(8,16,30,.94)',stroke:NL_N.msisdn,lw:3,a:b1,glow:NL_N.msisdn,blur:14});
  txt('MSISDN',970,200,40,NL_N.msisdn,{w:900,a:b1});txt('E.164 の電話番号',970,262,21,INK,{w:700,a:b1});txt('いわゆる「電話番号」',970,306,18,DIM,{w:600,a:b1});txt('最大15桁',970,350,21,NL_N.msisdn,{w:800,a:b1});
  const tl=seg(u,4.2,4.8);if(tl>0){rr(436,330,100,40,10,{stroke:GOLD,lw:3,a:tl,glow:GOLD,blur:10});pill('末尾',486,415,GOLD,{size:17,a:tl})}
  K.link([[540,350],[736,350]],GOLD,{k:seg(u,4.8,6.2),arrow:1,a:tl});
  pill('末尾から計算？',640,300,GOLD,{size:19,a:seg(u,5,5.6)});
  K.cross(640,350,52,RED,seg(u,6.4,7));K.burst(640,350,seg(u,6.4,7.2),RED,{r:60});
  const g=seg(u,7.2,8);if(g>0){nl_band('算出できる一般則は、ない',640,470,560,RED,g,24)}
  const x1=seg(u,9.4,10),x2=seg(u,11.6,12.2);
  if(x1>0)pill('電話番号を変えずに、SIM を交換する場合もある',640,560,NL_C,{size:20,a:x1});
  if(x2>0)pill('データ専用で、電話番号を公開しない場合もある',640,622,NL_C,{size:20,a:x2});
},'cool');
cap(.4,4.4,'IMSIと電話番号は、別々の資源だ。');cap(4.8,9.2,'IMSIの末尾から電話番号を計算する、一般則はない。');cap(9.4,13.8,'番号を変えず交換する場合も、公開しない場合もある。');ev(1,'tick');ev(2.2,'tick');ev(6.5,'no');

// ============================================================ 4 だれが番号を出し、管理するか
scene(14,'だれが、番号を管理するか',TAG,(u,d,t)=>{K.bg('paper',t,{dim:.15});
  K.zone(50,110,580,470,'IMSI',NL_N.imsi,{a:seg(u,.2,.8),fill:'rgba(92,195,199,.05)'});
  K.zone(670,110,560,470,'MSISDN',NL_N.msisdn,{a:seg(u,7,7.6),fill:'rgba(127,168,245,.05)'});
  const a1=seg(u,.8,1.4);K.node(230,240,260,76,'通信事業者',{icon:'office',col:NL_N.imsi,sub:'割り当てを受けた範囲',a:a1,hit:seg(u,1.6,2.4)});
  const r1=seg(u,2.6,3.4);if(r1>0){rr(110,320,240,50,12,{fill:'rgba(92,195,199,.16)',stroke:NL_N.imsi,lw:2.5,a:r1});txt('範囲の中で加入者部分',230,346,19,INK,{w:700,a:r1})}
  const v=seg(u,4.4,5);K.node(440,470,200,70,'代行会社',{icon:'factory',col:GOLD,sub:'生成を代行',a:v});
  K.link([[270,372],[400,436]],GOLD,{k:seg(u,5,5.8),a:v*.9,lw:2.5});
  const w=seg(u,6,6.8);if(w>0){nl_band('使ってよい範囲は、発注・委任の取り決めで決まる',340,545,560,GOLD,w,19)}
  const b1=seg(u,7.6,8.2);K.node(950,240,270,76,'番号管理',{icon:'db',col:NL_N.msisdn,sub:'通信事業者のシステム',a:b1,hit:seg(u,8.4,9.2)});
  const b2=seg(u,9.4,10);K.node(950,430,240,76,'加入者',{icon:'phone',col:BLUE,sub:'番号を関連付ける',a:b2});
  K.link([[950,282],[950,390]],NL_N.msisdn,{k:seg(u,10,10.8),arrow:1,a:b2});
  pill('国内で割り当てられた番号帯など',950,520,NL_N.msisdn,{size:18,a:seg(u,11.2,11.8)});
},'cool');
cap(.4,5.8,'IMSIは、通信事業者が割り当てを受けた範囲の中で管理する。');cap(6,10.6,'生成を代行しても、範囲は取り決めで決まる。');cap(10.8,13.8,'電話番号は、加入者へ関連付ける。');ev(1.6,'tick');ev(5,'tick');ev(8.4,'tick');ev(10.4,'ok');

// ============================================================ 5 識別子の連なり
const NL_L=[{label:'MSISDN／GPSI',sub:'電話番号',col:NL_N.msisdn},{label:'IMSI／SUPI',sub:'加入者',col:NL_N.imsi},{label:'ICCID',sub:'プロファイル',col:NL_N.iccid},{label:'EID',sub:'eUICC本体',col:NL_N.eid},{label:'VIN・Device ID',sub:'車両・機器',col:TEAL}];
const NL_CARD=[['車両、TCU、メーカーのサービス上の機器','取付・交換・所有者変更・廃棄の履歴を持つ'],['eUICC 本体の 32 桁の識別子','プロファイルを切り替えても同じ。TCU 交換では変わり得る'],['SIM／eSIM プロファイルの識別','eSIM では EID と同一ではない。複数持ち得る'],['加入者の恒久識別','5G では SUPI の代表形式が IMSI'],['電話番号／外部サービスから使う識別','番号があることと、音声契約が有効なことは別']];
scene(16,'識別子は、別のものを指す',TAG,(u,d,t)=>{K.bg('grid',t);
  const T0=[3.2,6.2,9.2,12,14];const idx=T0.reduce((p,s,i)=>u>=s?i:p,-1);
  const hl=idx<0?undefined:4-idx;
  K.stack(300,370,460,NL_L,{k:seg(u,.4,3)*5,hl,h:68,gap:10});
  if(idx>=0){const e=seg(u,T0[idx],T0[idx]+.6),c=NL_L[4-idx].col;
    rr(600,170,630,280,16,{fill:'rgba(8,16,30,.95)',stroke:c,lw:3,a:e,glow:c,blur:14});
    txt(NL_L[4-idx].label,632,222,38,c,{w:900,al:'left',a:e});K.fit(NL_CARD[idx][0],632,290,570,25,INK,{w:800,al:'left',a:e});
    K.fit(NL_CARD[idx][1],632,350,570,21,DIM,{w:600,al:'left',a:e});
    const p1=seg(u,T0[idx]+1.2,T0[idx]+1.8),p2=seg(u,T0[idx]+2.4,T0[idx]+3);
    if(idx===1){pill('プロファイルを切り替える → 同じ',790,500,GREEN,{size:19,a:p1});pill('TCU を交換する → 変わり得る',790,560,RED,{size:19,a:p2})}
    if(idx===2)pill('1 つの eUICC に、複数の ICCID',790,500,NL_N.iccid,{size:19,a:p1});
  }
},'cool');
cap(.4,5.6,'番号は似ていても、発行元も、使う装置も、変わる時も別。');cap(6,11.4,'EIDは本体、ICCIDはその中のプロファイル。');cap(11.6,15.6,'加入者の識別と電話番号は、さらに別だ。');ev(1,'tick');ev(3.3,'tick');ev(6.3,'tick');ev(9.3,'tick');ev(12.1,'tick');

// ============================================================ 6 番号の状態
scene(14,'番号の状態',TAG,(u,d,t)=>{K.bg('paper',t,{dim:.2});
  txt('教材上の状態',640,130,26,NL_C,{w:900,a:seg(u,.2,.8)});
  const step=1.25,t0=2.6,pos=Math.max(0,(u-t0)/step),idx=Math.min(5,Math.floor(pos)),fr=Math.min(1,pos-idx);
  const run=u>=t0&&pos<6;
  NL_ST1.draw(u,1,{cur:'n'+(run?idx:(pos>=6?6:0)),from:run?'n'+idx:undefined,to:run?'n'+(idx+1):undefined,k:run?ease(fr):0,show:seg(u,.5,2.2)*6,t,done:pos>=1?Array.from({length:Math.min(6,Math.floor(pos))},(_,i)=>'n'+i):[]});
  const b=seg(u,10.4,11.2);
  if(b>0){[1,4].forEach(i=>rr(110+i*177-72,330-48,144,96,14,{stroke:GOLD,lw:3.5,a:b,glow:GOLD,blur:14}));
    K.link([[287,425],[287,470],[640,470]],GOLD,{k:b,a:b});K.link([[818,425],[818,470],[640,470]],GOLD,{k:b,a:b});
    nl_band('予約と使用開始は、分ける',640,470,420,GOLD,b,22)}
  txt('実際の名称や待機期間は、事業者や制度で異なる',640,610,19,DIM,{w:600,a:seg(u,11.6,12.2)});
},'cool');
cap(.4,5.4,'番号には状態がある。利用可能から、使用中、解約、再利用待ちへ。');cap(10.2,13.8,'予約と使用開始は、分けて持つ。');ev(2.8,'tick');ev(4.1,'tick');ev(5.4,'tick');ev(6.6,'tick');ev(7.9,'tick');ev(10.5,'ding');

// ============================================================ 7 空きへ戻さない
scene(13,'無条件で、空きへ戻さない',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.1});
  NL_ST2.draw(u,1,{cur:'n0',show:6,t});
  const I=[['使わなかった番号',240],['生成に失敗した番号',640],['返品された部品',1040]];
  I.forEach((n,i)=>{const e=seg(u,1+i*.8,1.6+i*.8);pill(n[0],n[1],500,GOLD,{size:20,a:e});
    K.link([[n[1],474],[n[1],340]],RED,{k:seg(u,3.6+i*.7,4.4+i*.7),a:seg(u,3.6+i*.7,4+i*.7)*.9,lw:3});
    K.cross(n[1],410,38,RED,seg(u,4.6+i*.7,5.1+i*.7))});
  K.link([[1040,340],[110,340],[110,240]],RED,{k:seg(u,6,7.2),arrow:1,a:seg(u,6,6.4)*.9,lw:3});
  K.cross(110,300,40,RED,seg(u,7.2,7.7));
  K.stamp('無条件では、戻さない',640,610,RED,seg(u,8,8.8),{size:34});
  nl_note('状態の名前は教材上のもの',seg(u,.6,1.2));
},'tense');
cap(.4,5.2,'使わなかった番号、生成に失敗した番号、返品された部品。');cap(5.6,11.6,'どれも、無条件で空きへ戻してはいけない。');ev(1.2,'tick');ev(2,'tick');ev(2.8,'tick');ev(4.8,'no');ev(8.1,'big');

// ============================================================ 8 管理レコード
const NL_REC=['発注ID','ロット','番号範囲','個別の対応（組）','仕様の版','採番した主体','使用の開始・終了の時刻','廃止の理由'];
scene(13,'1 件の管理レコード',TAG,(u,d,t)=>{K.bg('paper',t,{dim:.2});
  const kk=seg(u,.8,7.4)*8;
  txt('管理レコードに、持たせる',60,100,26,NL_C,{w:900,al:'left',a:seg(u,.2,.8)});
  const C=K.checklist(60,130,540,NL_REC,kk,{rowH:52,col:NL_C});
  K.doc(930,320,{s:2.1,lines:6,col:GOLD,label:'管理レコード',a:seg(u,.4,1)});
  NL_REC.forEach((s,i)=>{const p=seg(u,.8+i*.825,1.7+i*.825);if(p>0&&p<1){const q=along([[610,C.rowY(i)],[860,320]],ease(p));circ(q[0],q[1],7,NL_C,{glow:NL_C,blur:14})}});
  const e=seg(u,8.6,9.4);if(e>0){nl_band('始まりと終わりの時刻を、持たせる',930,560,500,GOLD,e,21)}
},'cool');
cap(.4,6.2,'発注、ロット、範囲、個別の対応、仕様の版、採番した主体。');cap(6.6,12.6,'使用の開始と終了の時刻、廃止の理由も、台帳へ。');ev(1,'tick');ev(3,'tick');ev(5,'tick');ev(7.2,'tick');ev(8.8,'ding');

// ============================================================ 9 組のずれ
scene(16,'件数が合っても、組がずれる',TAG,(u,d,t)=>{K.bg('desk',t,{dim:.25});
  const R=[['ICCID ①','IMSI ①','IMSI ②'],['ICCID ②','IMSI ②','IMSI ③'],['ICCID ③','IMSI ③','IMSI ④'],['ICCID ④','IMSI ④','IMSI ①']];
  const h=seg(u,5,6);
  const T=K.table(60,130,{cols:[{label:'ICCID（例）',w:200},{label:'正しい組',w:200},{label:'登録された組',w:220}],rows:R.map(r=>[r[0],r[1],h>0?r[2]:'']),k:seg(u,.5,3)*4,hl:h>0?[0,1,2,3].map(i=>[i,2,RED]):[],rowH:50,size:20,col:NL_C});
  const c=seg(u,3.4,4.2);if(c>0){pill('件数は一致',1010,200,GREEN,{size:21,a:c});check(1170,200,26,GREEN,seg(u,4,4.5))}
  const s=seg(u,6.2,7);if(s>0){pill('組が 1 行ずれている',1010,290,RED,{size:21,a:s});K.cross(1170,290,26,RED,seg(u,6.6,7.1))}
  K.stamp('誤開通',1050,390,RED,seg(u,7.6,8.4),{size:40});
  const q=seg(u,9.6,10.2);
  if(q>0){pill('表計算で数値にすると、先頭の 0 が消える',640,500,GOLD,{size:20,a:q});
    const dk=seg(u,11,11.8);K.digits(640,590,'00123456',[{n:8,label:'数字の列（例）',col:NL_C}],{cell:44,k:1,a:q,drop:[0,1],dropK:dk});
    const g=seg(u,12.6,13.4);if(g>0)pill('文字列で、全桁を保つ',1030,590,GREEN,{size:21,a:g})}
  nl_note('架空の例',seg(u,.6,1.2));
},'tense');
cap(.4,5.8,'件数だけ合っていても、ICCIDとIMSIの組が1行ずれたら、誤開通になる。');cap(9.8,15.6,'番号は数値にせず、文字列で。先頭の0も全桁も守る。');ev(1,'tick');ev(5.2,'no');ev(7.7,'no');ev(11.2,'dn');ev(12.8,'ok');

// ============================================================ 10 EF_MSISDN の表示値
scene(12,'「自分の番号」が空でも',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.1});
  K.phone(190,300,{s:1.6,label:'端末',a:seg(u,.2,.8)});
  const e=seg(u,.8,1.4);nl_chip(190,500,'自分の番号：空',GOLD,e,230);
  const f=seg(u,2.2,3);if(f>0){pill('EF_MSISDN の表示値は、正本にしない',350,600,RED,{size:19,a:f})}
  const z=seg(u,3.6,4.2);K.zone(540,130,680,330,'照合する先',NL_C,{a:z,fill:'rgba(92,195,199,.05)'});
  K.checklist(580,190,600,['通信事業者の番号管理','加入者管理','回線管理PFの反映時刻'],seg(u,4.4,8)*3,{rowH:68,col:NL_C});
  const g=seg(u,8.6,9.4);if(g>0){nl_band('空だけでは、開通失敗と決めない',880,540,520,GOLD,g,22)}
},'cool');
cap(.4,5.4,'端末の「自分の番号」が空でも、それだけで失敗とは言えない。');cap(5.8,11.6,'番号管理、加入者管理、回線管理PFの反映時刻を照合する。');ev(1,'tick');ev(4.6,'tick');ev(5.8,'tick');ev(7,'tick');ev(8.8,'ding');

// ============================================================ 11 有効期間付きの対応表
scene(13,'有効期間付きの対応表',TAG,(u,d,t)=>{K.bg('paper',t,{dim:.2});
  txt('変更の前と後を、1 つずつ',640,100,26,NL_C,{w:900,a:seg(u,.2,.8)});
  const sk=seg(u,5.6,6.4);
  K.table(200,140,{cols:[{label:'Device ID',w:220},{label:'ICCID',w:260},{label:'有効期間',w:280}],rows:[['車 A','旧 ICCID','変更前まで'],['車 A','新 ICCID','変更後から']],k:seg(u,.8,4.4)*2,strike:[0],sk,hl:[[1,-1,GOLD]],rowH:60,size:22,col:NL_C});
  K.timeline(640,500,960,[{pos:.1,label:'変更前',col:RED},{pos:.5,label:'ICCID を変更',col:GOLD},{pos:.9,label:'変更後',col:GREEN}],seg(u,6.8,10.4),{col:NL_C});
  nl_note('例の表記',seg(u,.8,1.4));
},'cool');
cap(.4,5.4,'ICCIDの変更は、前と後を、有効期間つきで残す。');cap(5.8,12.2,'変更前後の対応表を出せば、いつの値かを言える。');ev(1.5,'tick');ev(3.2,'tick');ev(5.8,'dn');ev(8.4,'tick');

// ============================================================ 12 3 つの台帳を順に突合
function nl_tabs(u,o){o=o||{};
  const A=K.table(60,150,{cols:[{label:'Device ID',w:170},{label:'ICCID',w:170}],rows:[['車 A','ICCID 新']],k:seg(u,.4,1.2),rowH:50,size:20,col:TEAL,hl:o.h0?[[0,-1,GOLD]]:[]});
  const B=K.table(450,150,{cols:[{label:'ICCID',w:170},{label:'電話番号',w:170}],rows:[['ICCID 新','番号 P']],k:seg(u,.7,1.5),rowH:50,size:20,col:GOLD,hl:o.h1?[[0,-1,GOLD]]:[]});
  const C=K.table(840,150,{cols:[{label:'電話番号',w:170},{label:'経路先',w:170}],rows:o.old?[['番号 P','加入者 新'],['番号 O','旧車両']]:[['番号 P','加入者 新']],k:seg(u,1,1.8)*(o.old?2:1),hl:(o.h2?[[0,-1,GOLD]]:[]).concat(o.old?[[1,-1,RED]]:[]),rowH:50,size:20,col:NL_C});
  return [A,B,C]}
scene(18,'台帳を順に、突き合わせる',TAG,(u,d,t)=>{K.bg('room',t,{dim:.2});
  const a1=seg(u,.3,.9);
  txt('メーカーの車両台帳',240,112,20,TEAL,{w:800,a:a1});txt('回線管理PF',620,112,20,GOLD,{w:800,a:a1});txt('ネットワーク',1010,112,20,NL_C,{w:800,a:a1});
  const S=[1.6,4.4,7.2],h0=u>=S[0],h1=u>=S[1],h2=u>=S[2],old=u>=11.4;
  const [A,B,C]=nl_tabs(u,{h0,h1,h2,old});
  if(u>=S[0])K.badge('1',130,112,GOLD,{r:16,fill:1,a:seg(u,S[0],S[0]+.5)});
  const l1=seg(u,S[1]-.2,S[1]+.8);if(l1>0)K.link([[404,A.rowY(0)],[446,B.rowY(0)]],GOLD,{k:l1,arrow:1,a:l1,lw:3});
  const l2=seg(u,S[2]-.2,S[2]+.8);if(l2>0)K.link([[794,B.rowY(0)],[836,C.rowY(0)]],GOLD,{k:l2,arrow:1,a:l2,lw:3});
  if(u>=S[1])K.badge('2',510,112,GOLD,{r:16,fill:1,a:seg(u,S[1],S[1]+.5)});
  if(u>=S[2])K.badge('3',895,112,GOLD,{r:16,fill:1,a:seg(u,S[2],S[2]+.5)});
  // サービス側の控え
  const cz=seg(u,8.8,9.6);
  const D=K.table(450,420,{cols:[{label:'Device ID',w:170},{label:'電話番号の控え',w:210}],rows:[['車 A','番号 O（旧）']],k:cz,rowH:50,size:20,col:RED,hl:u>=11.4?[[0,-1,RED]]:[]});
  txt('サービス側',560,396,20,RED,{w:800,a:cz});
  const r=seg(u,11.4,12.6);
  if(r>0){K.link([[870,D.rowY(0)],[925,D.rowY(0)],[925,C.rowY(1)+28]],RED,{k:r,arrow:1,a:r,lw:3});pill('想定：番号 O の経路は旧車両',1010,480,RED,{size:18,a:seg(u,12.4,13)})}
  const sp=seg(u,13.6,14.4);
  if(sp>0){K.spot(560,D.rowY(0),150,.7*sp);
    K.table(450,420,{cols:[{label:'Device ID',w:170},{label:'電話番号の控え',w:210}],rows:[['車 A','番号 O（旧）']],rowH:50,size:20,col:RED,hl:[[0,-1,RED]],a:sp});
    K.stamp('旧い値は、ここ',560,560,RED,seg(u,14.2,15),{size:32})}
  nl_note('架空の 1 件の例',seg(u,.6,1.2));
},'tense');
cap(.4,6.4,'機器のIDから、ICCID、電話番号、経路へ。台帳を順にたどる。');cap(6.8,13.2,'ICCIDは新しい。でも、サービス側の電話番号の控えが旧い。');cap(13.6,17.6,'こうして、旧い値が使われた場所を説明できる。');ev(1.7,'tick');ev(4.5,'tick');ev(7.3,'tick');ev(9,'tick');ev(11.6,'no');ev(14.3,'big');

// ============================================================ 13 まとめ
scene(9,'まとめ',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});
  K.recap(u,['番号は、出す所も、使う装置も別','予約と使用開始を分け、空きへは無条件で戻さない','組・時刻・理由を、文字列の台帳に残す','台帳を順に突き合わせ、旧い値を見つける'],{col:NL_C,t0:.8,step:1.5});
},'bright');
cap(.4,4.8,'番号は別々。状態を分けて、台帳に残す。');cap(5,8.8,'ずれたら、台帳を順に突き合わせる。');

// ============================================================ 14 しめ
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'番号は、台帳で突き合わせる。','採番と台帳'),'bright');
cap(.8,6.5,'だれが出し、どこに載り、どこで突き合わせるか。それが採番と台帳だ。');ev(2,'big');
