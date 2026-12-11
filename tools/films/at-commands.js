// ATコマンド実践 — 機器と会話して、切り分ける（路線9 クルマとIoT）
// 筋：1 台の通信機（ローミング拒否の例）に、黒い画面で命令を打ち、六段を下から順に確かめる。第四段で止まる。
const atC='#C5DD6A';
const TAG=['AT COMMANDS',atC];
// ---- 台本内の小さな部品（at 接頭辞）----
function atNote(s,a=1){txt(s||'架空の 1 件の例',1244,702,14,DIM,{al:'right',w:700,a})}
function atHead(n,s,sub,a=1){K.badge(String(n),66,48,atC,{r:22,fill:1,a});txt(s,102,46,28,INK,{al:'left',w:900,a});if(sub)txt(sub,102,78,16,DIM,{al:'left',w:700,a})}
// 六段のはしご：① が下、⑥ が上。st は 6 個（'ok','now','ng','na','wait'）
const AT_LAD=['電源とAT応答','SIM認識','電波','登録','ベアラとIP','上位疎通'];
const AT_LAD_W={ok:'確認ずみ',now:'いま調べている',ng:'ここで止まる',na:'まだ意味を持たない',wait:''};
function atLadder(px,py,st,a=1){
  txt('六段（下から上へ）',px+135,py-24,17,DIM,{w:700,a});
  for(let i=0;i<6;i++){
    const s=st[i],y=py+(5-i)*68;
    const col={ok:GREEN,now:atC,ng:RED,na:DIM,wait:DIM}[s];
    const dim=(s==='na'||s==='wait')?.55:1;
    rr(px,y,270,58,12,{fill:'rgba(8,16,30,.92)',stroke:col,lw:s==='now'||s==='ng'?3:2,glow:(s==='now'||s==='ng')?col:null,blur:16,a:a*dim,dash:s==='na'?[6,5]:null});
    K.badge(String(i+1),px+28,y+29,col,{r:16,fill:s==='ok'||s==='ng'||s==='now',a:a*dim});
    txt(AT_LAD[i],px+54,y+21,18,INK,{al:'left',w:800,a:a*dim});
    if(AT_LAD_W[s])txt(AT_LAD_W[s],px+54,y+43,14,col,{al:'left',w:700,a:a*dim});
    if(s==='ok')check(px+244,y+29,18,GREEN,a);
    if(s==='ng')K.cross(px+244,y+29,18,RED,a);
    if(i<5)line(px+135,y-2,px+135,y-10,DIM,2,{a:a*.6});
  }
}
// 読み方の札
function atRead(px,py,w,lines,col,a=1,hd){
  const h=44+lines.length*34;
  rr(px,py,w,h,14,{fill:'rgba(8,16,30,.94)',stroke:col,lw:2.5,glow:col,blur:12,a});
  txt(hd||'読み方',px+18,py+22,16,col,{al:'left',w:900,a});
  lines.forEach((s,i)=>txt(s,px+18,py+54+i*34,19,INK,{al:'left',w:600,a}));
  return h;
}

// 1. 題 ----------------------------------------------------------------
scene(7,'',TAG,(u,d,t)=>{
  K.bg('grid',t);
  const a=seg(u,.4,1.4);
  title('ATコマンド実践','機器と会話して、切り分ける',a,{y:220,size:68,k:'黒い画面の素振り',kc:atC});
  K.laptop(380,500,{s:1.2,a:seg(u,1,1.8)});
  K.console(500,420,420,140,['> AT','OK'],seg(u,2,4.6)*2,{title:'黒い画面（架空の例）',col:atC,t,a:seg(u,1.4,2)});
},'cool');
cap(.5,6.5,'黒い画面に命令を打つと、機器が返事をくれる。');ev(.6,'ding');ev(2.2,'tick');ev(4.2,'ok');

// 2. つかみ：会話 ------------------------------------------------------
scene(13,'機器と、直接話す',TAG,(u,d,t)=>{
  K.bg('desk',t,{dim:.35});
  pill('つながらない。原因は、六段のどこか',640,76,RED,{size:22,a:seg(u,.3,1)});
  K.console(50,150,560,230,['> AT','OK','> AT+CPIN?','+CPIN: READY','OK'],seg(u,2,10)*5,{title:'黒い画面（架空の例）',col:atC,t,size:18,hl:u>10.2?3:null,hlc:GREEN});
  K.laptop(780,260,{s:1.2,label:'ノート PC',a:seg(u,.8,1.4)});
  K.tcu(1090,260,{s:1.2,label:'モジュール',a:seg(u,1,1.6),t});
  K.link([[840,230],[1030,230]],atC,{k:seg(u,2,3),arrow:1});
  K.link([[1030,300],[840,300]],GREEN,{k:seg(u,4.2,5.2),arrow:1,dim:1});
  pill('命令',935,190,atC,{size:17,a:seg(u,2.6,3.2)});
  pill('返事',935,342,GREEN,{size:17,a:seg(u,4.8,5.4)});
  K.burst(1090,260,seg(u,5,5.8),GREEN);
  rr(660,430,560,120,14,{fill:'rgba(8,16,30,.94)',stroke:atC,lw:2.5,a:seg(u,6.5,7.1)});
  txt('共通の言葉は、AT コマンド',940,468,22,atC,{w:900,a:seg(u,6.7,7.3)});
  txt('規格は 3GPP TS 27.007',940,508,19,INK,{w:700,a:seg(u,7,7.6)});
  pill('新人の素振り：手が覚えるまで繰り返す',640,630,GOLD,{size:20,a:seg(u,9.5,10.3)});
  atNote('命令と返事は、シミュレーターの例');
},'cool');
cap(.5,6.4,'つながらない。原因は、どこか。機器に直接、たずねてみよう。');
cap(6.8,12.6,'ATコマンドは、機器と話す共通の言葉。命令を打つと、返事が返る。');
ev(2.6,'tick');ev(4.4,'blip');ev(5.2,'ok');ev(7,'ding');

// 3. 六段の地図 ---------------------------------------------------------
scene(14,'調べる順番は、六段',TAG,(u,d,t)=>{
  K.bg('paper',t);
  txt('六段を、下から順に',640,66,32,INK,{w:900,a:seg(u,0,.7)});
  const items=[{label:['電源と','AT応答']},{label:['SIM','認識']},{label:['電波']},{label:['登録']},{label:['ベアラ','と IP']},{label:['上位','疎通']}];
  K.steps(640,230,1180,items,seg(u,1.2,6.5)*6,{t});
  const CM=[['AT'],['AT+CPIN?','AT+CIMI'],['AT+CSQ'],['AT+CEREG?'],['AT+CGPADDR'],['ping / TLS']];
  const cc=[TEAL,GOLD,BLUE,GREEN,RED,atC];
  CM.forEach((c,i)=>c.forEach((s,j)=>pill(s,150+i*196,350+j*50,cc[i],{size:17,a:seg(u,2.5+i*.5,3.1+i*.5)})));
  txt('下の段',70,425,16,DIM,{al:'left',w:700,a:seg(u,2,2.6)});
  txt('上の段',1210,425,16,DIM,{al:'right',w:700,a:seg(u,2,2.6)});
  rr(120,480,1040,110,16,{fill:'rgba(8,16,30,.94)',stroke:GOLD,lw:3,glow:GOLD,blur:14,a:seg(u,7.5,8.2)});
  txt('上の段の異常は、下の段が健全で、初めて意味を持つ',640,517,26,GOLD,{w:900,a:seg(u,7.8,8.5)});
  txt('飛ばした段の数だけ、調査はやり直しになる',640,560,20,INK,{w:700,a:seg(u,10,10.8)});
  atNote('命令は、章の六段のとおり');
},'cool');
cap(.5,6.4,'調べる順番は六段。電源に近い下の段から、順に見ていく。');
cap(6.8,13.4,'上の段の異常は、下の段が健全で、初めて意味を持つ。');
for(let i=0;i<6;i++)ev(1.5+i*.9,'tick');ev(7.8,'big');

// 4. ① 電源とAT応答 ----------------------------------------------------
scene(13,'① 電源とAT応答',TAG,(u,d,t)=>{
  K.bg('room',t,{dim:.3});
  atHead(1,'電源とAT応答','会話できるか');
  K.rings(140,470,t,atC,{max:80,a:seg(u,4.2,5)*.7*(1-seg(u,8,9))});
  K.laptop(140,230,{s:1.1,label:'ノート PC',a:seg(u,.5,1.1)});
  K.tcu(140,470,{s:1.1,label:'モジュール',a:seg(u,.7,1.3),t});
  K.link([[100,300],[100,410]],atC,{k:seg(u,1.6,2.6),arrow:1});
  K.link([[180,410],[180,300]],GREEN,{k:seg(u,3.8,4.8),arrow:1,dim:1});
  pill('命令',50,355,atC,{size:17,a:seg(u,2,2.6)});
  pill('返事',230,355,GREEN,{size:17,a:seg(u,4.4,5)});
  K.console(330,120,600,160,['> AT','OK'],seg(u,1.4,5)*2,{title:'黒い画面 — 通信モジュール（架空の例）',col:atC,t,size:20,hl:u>5.2?1:null,hlc:GREEN});
  K.burst(790,215,seg(u,4.8,5.6),GREEN);
  atRead(330,330,600,['OK が返った＝モデムは生きている','会話が成り立った'],GREEN,seg(u,5.6,6.3));
  pill('第一段、クリア',630,540,GREEN,{size:22,a:seg(u,7.8,8.5)});
  atLadder(955,120,[u>8?'ok':'now','wait','wait','wait','wait','wait'],seg(u,.4,1));
  atNote('架空の例');
},'cool');
cap(.5,6.4,'第一段。AT と打つ。OK が返れば、機器は生きている。');
cap(6.8,12.6,'会話が成り立った。ここで、次の段へ進める。');
ev(1.8,'tick');ev(4,'blip');ev(4.9,'ok');ev(7.8,'ok');

// 5. ② SIM認識 ---------------------------------------------------------
scene(14,'② SIM認識',TAG,(u,d,t)=>{
  K.bg('grid',t);
  atHead(2,'SIM認識','CPIN と CIMI で、SIM を読む');
  K.console(50,110,640,330,['> AT+CPIN?','+CPIN: READY','OK','> AT+CIMI','001010123456789','OK','> AT+CCID','+CCID: 8999011234567890121','OK'],seg(u,1,8)*9,{title:'黒い画面（架空の例）',col:atC,t,size:18,hl:u>8.2?4:null,hlc:GREEN});
  K.sim(820,230,{s:1.2,label:'SIM',a:seg(u,1,1.6),on:seg(u,2.4,3.4)});
  K.burst(820,230,seg(u,3.2,4),GREEN);
  const D=K.digits(390,545,'001010123456789',[{n:5,label:'001-01',sub:'試験用の PLMN',col:GOLD},{n:10,label:'IMSI のつづき',col:BLUE}],{cell:42,k:seg(u,4.5,8)*2,a:seg(u,4.2,4.8)});
  pill('先頭の 001-01 は、教材用の架空の値',390,676,GOLD,{size:18,a:seg(u,8.5,9.2)});
  rr(716,330,222,110,12,{fill:'rgba(8,16,30,.94)',stroke:RED,lw:2.5,a:seg(u,9.8,10.4)});
  txt('まだ未確認',827,358,19,RED,{w:900,a:seg(u,10,10.6)});
  txt('認証・同期',827,390,17,INK,{w:700,a:seg(u,10.2,10.8)});
  txt('網側の記録',827,418,17,INK,{w:700,a:seg(u,10.4,11)});
  atLadder(955,120,['ok',u>9?'ok':'now','wait','wait','wait','wait'],seg(u,.4,1));
  atNote('番号は教材用の架空の値');
},'cool');
cap(.5,6.4,'第二段。SIM を認識しているか。CPIN と CIMI で見る。');
cap(6.8,13.4,'番号が読めても、認証が通るかは、まだ分からない。');
ev(1.4,'tick');ev(2.8,'blip');ev(4.2,'ok');for(let i=0;i<2;i++)ev(5+i*1.2,'tick');ev(9.8,'no');

// 6. 落とし穴：SIM未挿入 -------------------------------------------------
scene(14,'落とし穴：電波が良くても、SIM が良いとは限らない',TAG,(u,d,t)=>{
  K.bg('desk',t,{dim:.3});
  atHead(2,'別の例：SIM が入っていない','第二段で、止まる');
  K.console(50,110,640,330,['> AT','OK','> AT+CPIN?','+CME ERROR: SIM not inserted','> AT+CSQ','+CSQ: 15,99','OK','> AT+CEREG?','+CEREG: 0,0','OK'],seg(u,1,9.5)*10,{title:'黒い画面（架空の例）',col:atC,t,size:18,hl:u>9.6?[3,5]:(u>4?3:null),hlc:u>9.6?GOLD:RED});
  K.sim(820,230,{s:1.2,label:'SIM なし',a:seg(u,.8,1.4),on:0});
  K.cross(820,230,50,RED,seg(u,3.6,4.2));
  pill('確定：物理の挿抜・接点・実装を見る',390,500,RED,{size:19,a:seg(u,4.6,5.3)});
  pill('電波が測れても、SIM が良い証拠ではない',390,560,GOLD,{size:19,a:seg(u,8,8.8)});
  pill('0 ＝ 登録の手続きが始まらない',390,620,DIM,{size:18,a:seg(u,10.2,10.9)});
  atLadder(955,120,['ok','ng','na','na','na','na'],seg(u,.4,1));
  atNote('シミュレーターの例');
},'tense');
cap(.5,6.4,'別の例。SIM が入っていない機器だ。第二段で止まる。');
cap(6.8,13.4,'電波の数字は、出ることがある。でも、電波が良くても、SIM が良いとは限らない。');
ev(3.6,'no');ev(4.8,'big');ev(8,'blip');ev(10.2,'tick');

// 7. ③ 電波 -------------------------------------------------------------
scene(14,'③ 電波',TAG,(u,d,t)=>{
  K.bg('night',t,{dim:.25});
  atHead(3,'電波','CSQ で、電波を測る');
  K.console(50,110,640,150,['> AT+CSQ','+CSQ: 18,99','OK'],seg(u,1,3.8)*3,{title:'この車（架空の例）',col:atC,t,size:20,hl:u>4?1:null,hlc:GREEN});
  K.rings(820,185,t,GREEN,{max:90,a:seg(u,3.5,4.2)*.8,clip:[775,140,90,90]});
  K.tcu(820,185,{s:1.1,label:'この車',a:seg(u,.8,1.4)});
  pill('電波も十分',390,310,GREEN,{size:20,a:seg(u,4.2,4.9)});
  K.console(50,360,640,200,['> AT+CSQ','+CSQ: 99,99','OK','> AT+CEREG?','+CEREG: 0,2','OK'],seg(u,6,10.5)*6,{title:'圏外の例（架空）',col:RED,t,size:18,hl:u>10.7?1:null,hlc:RED});
  K.tcu(820,470,{s:1.1,label:'圏外の車',a:seg(u,5.6,6.2),col:DIM});
  K.cross(820,470,40,RED,seg(u,8.6,9.2));
  pill('99 ＝ 測れない。アンテナ・設置場所・バンドが先',390,610,RED,{size:19,a:seg(u,10.8,11.6)});
  atLadder(955,120,['ok','ok',u>4.6?'ok':'now','wait','wait','wait'],seg(u,.4,1));
  atNote('架空の例');
},'cool');
cap(.5,6.4,'第三段。CSQ で電波を見る。この車は、電波も十分だ。');
cap(6.8,13.4,'数字が 99 なら測れない。アンテナや設置場所を、先に直す。');
ev(1.8,'tick');ev(4.2,'ok');ev(6.4,'tick');ev(8.6,'no');

// 8. ④ 登録 ------------------------------------------------------------
scene(14,'④ 登録',TAG,(u,d,t)=>{
  K.bg('paper',t);
  atHead(4,'登録','CEREG の値で、登録の状態を読む');
  const T=K.table(60,110,{cols:[{label:'値',w:90,al:'c'},{label:'状態',w:420},{label:'次の一手',w:650}],
    rows:[['0','未登録・探索もしていない','SIM認識と無線設定を疑う'],['1','登録済（自網）','正常。次の段（ベアラ）へ'],['2','未登録・探索中','電波・バンド設定・時間経過を観察'],['3',{s:'登録拒否',col:RED},'拒否の理由（cause）の特定へ進む'],['4','unknown（例：圏外）','圏外なら、アンテナ・設置場所・バンド設定を確認'],['5','登録済（ローミング）','正常。海外で運用する機器では期待値']],
    k:seg(u,1,6.5)*6,rowH:46,size:19,col:atC,hl:u>7.5?[[3,-1,RED]]:[]});
  K.console(60,470,500,150,['> AT+CEREG?','+CEREG: 0,3','OK'],seg(u,7,9.5)*3,{title:'この車（架空の例）',col:atC,t,size:20,hl:u>9.6?1:null,hlc:RED});
  K.stamp('登録拒否',860,540,RED,seg(u,10,10.6),{size:34});
  pill('3 の先が、本番',860,610,GOLD,{size:20,a:seg(u,11,11.8)});
  atNote('値の意味は、章の早見表');
},'cool');
cap(.5,6.4,'第四段。CEREG の値で、登録の状態を読む。');
cap(6.8,13.4,'この車は 3。登録が、拒否されている。ここからが本番だ。');
for(let i=0;i<6;i++)ev(1.2+i*.85,'tick');ev(9.5,'no');ev(10,'big');

// 9. 拒否の理由を読む --------------------------------------------------------
scene(14,'拒否の理由を、どう読むか',TAG,(u,d,t)=>{
  K.bg('room',t,{dim:.3});
  atHead(4,'登録：拒否の理由','この例の返事だけでは、理由が分からない');
  K.console(50,110,560,230,['> AT+CEREG?','+CEREG: 0,3','OK','> AT+COPS?','+COPS: 2','OK'],seg(u,1,5)*6,{title:'この車（架空の例）',col:atC,t,size:19,hl:u>5.2?[1,4]:null,hlc:RED});
  pill('この返事には、理由が入っていない',330,395,RED,{size:19,a:seg(u,5.4,6.1)});
  pill('AT+COPS=? なら見えるのに、入れない ＝ 拒否の典型',330,455,GOLD,{size:19,a:seg(u,7,7.8)});
  txt('COPS の 2 は、登録解除の状態',330,515,18,INK,{w:700,a:seg(u,7.6,8.4)});
  txt('次の一手',930,118,22,atC,{w:900,a:seg(u,2,2.6)});
  K.steps(930,380,440,[{label:['直近の拒否理由','を読む'],sub:'AT+CEER など'},{label:['網側のログ','を見る'],sub:'EMM Cause'},{label:['拒否理由の表','と照合する']}],seg(u,8,12.5)*3,{vert:true,bw:400,h:80,t});
  atNote('命令は、章の例');
},'cool');
cap(.5,6.4,'この返事には、拒否の理由が入っていない。次の一手は三つ。');
cap(6.8,13.4,'機器の命令で読む。網のログを見る。表と照らし合わせる。');
ev(1.8,'tick');ev(3.4,'blip');ev(5.6,'no');ev(8.4,'tick');ev(10,'tick');ev(11.6,'ok');

// 10. 拒否理由の表 --------------------------------------------------------
scene(14,'代表的な拒否の理由',TAG,(u,d,t)=>{
  K.bg('grid',t);
  atHead(4,'拒否の理由（cause）','番号で、疑う先が決まる');
  const rows=[['#2','IMSI unknown in HSS','HSS 未投入・解約済'],['#3 / #6','Illegal UE / ME','認証失敗・IMEI ブロック'],['#7','EPS services not allowed','契約種別とサービスの不一致'],['#11','PLMN not allowed','ローミング協定・許可国リスト外'],['#12','Tracking area not allowed','TA 単位の在圏制限'],['#13','Roaming not allowed in this tracking area','ローミング規制・協定'],['#15','No suitable cells in tracking area','在圏できるセルが無い'],['#27','Missing or unknown APN（ESM）','APN 設定ミス']];
  const cfg={cols:[{label:'Cause',w:120,al:'c'},{label:'意味',w:500},{label:'典型犯人',w:480}],k:seg(u,1,7)*8,rowH:46,size:18,col:atC};
  const T=K.table(80,100,{...cfg,rows,hl:u>8?[[3,-1,GOLD],[5,-1,GOLD]]:[]});
  if(u>8){
    const q=seg(u,8,9);K.spot(640,T.rowY(4),120,.7*q);
    [3,5].forEach(i=>{const y=T.rowY(i);rr(80,y-23,1100,46,6,{fill:'rgba(8,16,30,.97)',stroke:GOLD,lw:3,glow:GOLD,blur:10,a:q});
      txt(rows[i][0],140,y,18,INK,{w:700,a:q});txt(rows[i][1],216,y,18,INK,{al:'left',w:700,a:q});txt(rows[i][2],716,y,18,INK,{al:'left',w:700,a:q})});
  }
  pill('渡航先での拒否なら、#11 と #13 が第一容疑',640,640,GOLD,{size:22,a:seg(u,10,10.8)});
  atNote('代表的なものだけ');
},'cool');
cap(.5,6.4,'拒否の理由は、番号で読む。代表的なものを並べた。');
cap(6.8,13.4,'渡航先での拒否なら、11 番か 13 番を、まず疑う。');
for(let i=0;i<8;i++)ev(1.2+i*.72,'tick');ev(8.2,'blip');ev(10,'big');

// 11. ⑤ ベアラとIP -------------------------------------------------------
scene(13,'⑤ ベアラとIP',TAG,(u,d,t)=>{
  K.bg('room',t,{dim:.3});
  atHead(5,'ベアラと IP','登録できていないと、張れない');
  K.console(50,110,640,150,['> AT+CGPADDR','ERROR'],seg(u,1,3.5)*2,{title:'この車（架空の例）',col:atC,t,size:20,hl:u>3.6?1:null,hlc:RED});
  K.cross(820,185,40,RED,seg(u,3.6,4.2));
  K.tcu(820,185,{s:1.1,label:'この車',a:seg(u,.6,1.2),col:DIM});
  atRead(50,300,640,['登録できていないのだから、','ベアラは張れない'],RED,seg(u,4.6,5.2),'ERROR の読み方');
  pill('原因ではなく、結果',370,470,GOLD,{size:24,a:seg(u,6,6.8)});
  K.console(50,520,640,120,['> AT+CGPADDR','+CGPADDR: 1,"10.123.45.67"'],seg(u,8.5,11)*2,{title:'登録できている車の例（架空）',col:GREEN,t,size:17,a:seg(u,8,8.6)});
  txt('IP が取れたら、あとは上位疎通',820,590,18,GREEN,{w:700,a:seg(u,11,11.8)});
  atLadder(955,120,['ok','ok','ok','ng',u>5?'na':'wait','na'],seg(u,.4,1));
  atNote('架空の例');
},'tense');
cap(.5,6.2,'第五段。登録できていないから、IP も取れない。');
cap(6.6,12.6,'これは原因ではなく、結果だ。調べるのは、第四段だ。');
ev(1.8,'tick');ev(3.4,'no');ev(6,'big');ev(9,'blip');ev(11,'ok');

// 12. まとめ ------------------------------------------------------------
scene(9,'',TAG,(u,d,t)=>{
  K.bg('grid',t);
  K.recap(u,['六段を、下から順に確かめる','上の段の異常は、下の段が健全で初めて意味を持つ','登録は、CEREG の値と拒否の理由で読む','ベアラが張れないのは、原因ではなく結果'],{col:atC});
},'bright');
cap(.5,8.5,'六段を下から。上の異常は、下が健全で初めて意味を持つ。');

// 13. しめ --------------------------------------------------------------
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'下から順に、会話する','ATコマンド実践'),'bright');
cap(.5,7.5,'飛ばした段の数だけ、調査はやり直し。下から、順に。');
cap(8,13.5,'黒い画面の素振りを、手が覚えるまで。');ev(.6,'ding');
