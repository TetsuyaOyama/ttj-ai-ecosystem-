// ログ・トリアージ — 怪しい一行を見つける（路線10 調べる力）
// 筋：黒い画面にログが流れ、見る人も一緒に「どの行か」を考える間（ま）を取ってから、その 1 行が光る。章の 6 つの演習から 3 つ（CASE 01・04・05）を選ぶ。
// 文面は、章の図のデータにある行だけ（長い行は一部を「…」で切って使う）。識別子は伏せ字・ダミー。
const ltC='#9FB3D9';
const TAG=['LOG TRIAGE',ltC];
// ---- 台本内の小さな部品（lt 接頭辞）----
const LT_X=40,LT_W=790,LT_SZ=18;
const LT_C1=['RRC: Connection Setup Complete (PLMN=99999, TAC=0x1A2B)','NAS: Attach Request (IMSI=00101**********, Attach Type=EPS)','NAS: Authentication Request / Response — SUCCESS','NAS: Attach Reject — EMM Cause #13 (Roaming not allowed …)','RRC: Connection Release (cause=other)'];
const LT_C4=['SIP: REGISTER — 200 OK (P-CSCF via Home, S8HR)','SIP: INVITE (SDP: audio AMR-WB only / no AMR-NB)','SIP: 488 Not Acceptable Here (Warning: 304 media type not …)','GTPv2: Bearer QCI=5 (IMS signaling) — active','SIP: BYE (not observed — call never established)'];
const LT_C5=['SGsAP: SGs association — state=ASSOCIATED (VLR⇔MME)','MAP: MT-ForwardSM → SMSC accepts, route via SGs','SGsAP: PAGING-REQUEST (service=SMS) — sent','S1AP: Paging — no UE response (3 attempts, eDRX cycle=81.92s)','SGsAP: UE-UNREACHABLE → SMSC retry queue (retry in 5min)'];
function lt_ry(py,i){return py+73+30*i}
function lt_con(py,lines,k,o){const n=lines.length;K.console(LT_X,py,LT_W,62+30*n+14,lines,k,Object.assign({size:LT_SZ,col:ltC,title:'ログの窓（章の架空ログ）'},o||{}))}
function lt_head(n,s,sub,a=1){K.badge(String(n),66,48,ltC,{r:22,fill:1,a});txt(s,102,46,28,INK,{al:'left',w:900,a});if(sub)K.fit(sub,102,78,1100,17,DIM,{al:'left',w:500,a})}
function lt_note(py,i,s,kind,a=1){if(a<=0)return;const y=lt_ry(py,i),c=kind==='hit'?GOLD:kind==='ok'?GREEN:ltC;
  if(kind==='ok')check(858,y,16,GREEN,a);else if(kind==='hit')circ(858,y,7,GOLD,{glow:GOLD,a});else line(850,y,866,y,ltC,3,{a});
  K.fit(s,884,y,352,17,c,{al:'left',w:700,a})}
function lt_frame(py,i,col,a=1){rr(LT_X+3,lt_ry(py,i)-15,LT_W-6,30,5,{stroke:col,lw:2.5,glow:col,blur:10,a})}
function lt_dim(py,i,a){rr(LT_X+3,lt_ry(py,i)-15,LT_W-6,30,4,{fill:'rgba(6,12,24,.62)',a})}
function lt_rowText(py,i,lines,col,a=1){let mx=0;lines.forEach(l=>{const m=K.mtw(l,LT_SZ,600);if(m>mx)mx=m});const av=LT_W-36,fs=mx>av?Math.max(14,Math.floor(LT_SZ*av/mx*10)/10):LT_SZ;K.mtxt(lines[i],LT_X+16,lt_ry(py,i),fs,col,{al:'left',w:600,a})}
// 考える間の砂時計（k 0→1 で、3 → 1 と減る輪）
function lt_timer(px,py,k,a=1){if(a<=0)return;const r=52;x.save();x.globalAlpha*=a;
  x.beginPath();x.arc(px,py,r,0,7);x.strokeStyle='rgba(147,160,181,.35)';x.lineWidth=8;x.stroke();
  x.save();x.shadowColor=GOLD;x.shadowBlur=14;x.beginPath();x.arc(px,py,r,-Math.PI/2,-Math.PI/2+Math.PI*2*(1-clamp(k)),false);x.strokeStyle=GOLD;x.lineWidth=8;x.lineCap='round';x.stroke();x.restore();
  txt(String(Math.max(1,Math.ceil(3*(1-clamp(k))))),px,py+2,46,INK,{w:900});x.restore()}
function lt_card(px,py,w,h,col,a=1){rr(px,py,w,h,14,{fill:'rgba(6,12,24,.9)',stroke:col,lw:2.5,glow:col,blur:10,a})}
function lt_ex(s,a=1){txt(s||'章の架空ログ（識別子はダミー）',1244,702,14,DIM,{al:'right',w:700,a})}

// 1. 題 ----------------------------------------------------------------
scene(7,'',TAG,(u,d,t)=>{
  K.bg('grid',t);
  const a=seg(u,.4,1.4);
  title('ログ・トリアージ','怪しい一行を、見つける',a,{y:200,size:68,k:'目を養う練習',kc:ltC});
  const L=['NAS: Attach Accept (EPS only, TAU timer=54min)','SIP: REGISTER — 200 OK (P-CSCF via Home, S8HR)','GTPv2: Bearer QCI=5 (IMS signaling) — active','SGsAP: SGs association — state=ASSOCIATED (VLR⇔MME)'];
  K.console(310,340,660,196,L,seg(u,1.2,3.6)*4,{size:17,col:ltC,title:'ログの窓（章の架空ログ）',t,a:seg(u,.8,1.4)});
  lt_ex('章の架空ログの行を、ケースをまたいで並べた例（識別子はダミー）',seg(u,1.2,1.8));
  const lp=seg(u,3,6);
  K.loupe(930-lp*460,420+Math.sin(lp*Math.PI*3)*36,{s:1.3,a:seg(u,2.8,3.4),col:GOLD});
},'cool');
cap(.5,6.5,'ログの山から、怪しい一行を見つける練習。');ev(.6,'ding');ev(3.4,'blip');

// 2. つかみ：ログの山 ---------------------------------------------------
scene(13,'ログの山',TAG,(u,d,t)=>{
  K.bg('room',t,{dim:.3});
  txt('どれも、それらしく見える',640,52,30,INK,{w:900,a:seg(u,.2,.9)});
  const P=['RRC: Connection Setup Complete (PLMN=99999, TAC=0x1A2B)','NAS: Attach Accept (EPS only, TAU timer=54min)','Diameter S6a: AIR/AIA — Result-Code=2001 (SUCCESS)','SIP: REGISTER — 200 OK (P-CSCF via Home, S8HR)','SGsAP: SGs association — state=ASSOCIATED (VLR⇔MME)','ES9+: AuthenticateClient — eUICC challenge verified','GTPv2: Bearer QCI=5 (IMS signaling) — active','SGsAP: PAGING-REQUEST (service=SMS) — sent','eUICC: memory available = 412KB (sufficient)','ESM: retry (3rd) — same reject','RRC: Connection Release (cause=other)','MAP: MT-ForwardSM → SMSC accepts, route via SGs'];
  K.console(40,100,880,420,P,seg(u,.8,8)*12,{size:18,col:ltC,title:'ログの窓（章の架空ログ）',t});
  K.eye(1090,250,{s:1.7,look:-.7+.4*Math.sin(t*2.6),a:seg(u,1,1.8),label:'目を養う'});
  K.callout(980,380,1100,400,'どの行？',GOLD,{a:seg(u,7,7.7),size:22});
  pill('本物の切り分けは、一行を探すことから始まる',640,590,GOLD,{size:21,a:seg(u,8.6,9.4)});
  lt_ex('章の架空ログの行を、ケースをまたいで並べた例（識別子はダミー）');
},'tense');
cap(.5,6.4,'本物の切り分けは、ログの山から「一行」を探すことから。');
cap(6.8,12.6,'どれも、それらしく見える。さあ、どの行を疑う？');
ev(1.2,'blip');ev(4,'tick');ev(7,'ping');ev(8.7,'ok');

// 3. 練習の型 ----------------------------------------------------------
scene(12,'練習の型',TAG,(u,d,t)=>{
  K.bg('paper',t);
  txt('練習は、この 4 つをくり返す',640,64,30,INK,{w:900,a:seg(u,0,.7)});
  const X=[188.5,489.5,790.5,1091.5],IC=['doc','eye','loupe','shield'],CL=[BLUE,TEAL,GOLD,GREEN];
  IC.forEach((n,i)=>K[n](X[i],250,{s:1.3,col:CL[i],a:seg(u,.8+i*.5,1.5+i*.5),mark:n==='shield'?'check':undefined,t}));
  K.steps(640,430,1160,[{label:['症状を','読む'],sub:'まず状況',col:BLUE},{label:['ログを','眺める'],sub:'流れる行',col:TEAL},{label:['怪しい一行','を選ぶ'],sub:'自分で',col:GOLD},{label:['外れた行の','理由も'],sub:'読む',col:GREEN}],seg(u,1.5,9)*4,{t});
  pill('当てることが目的ではない。理由まで読む',640,590,GOLD,{size:21,a:seg(u,9,9.8)});
  lt_ex('章の「道場の心得」より');
},'cool');
cap(.5,6,'練習の型は 4 つ。症状を読み、ログを眺め、一行を選ぶ。');
cap(6.4,11.6,'外れた行にも「なぜ違うか」の答えがある。');
for(let i=0;i<4;i++)ev(1.8+i*1.7,'tick');ev(9.1,'ok');

// 4. CASE 01：流れて、考えて、光る ---------------------------------------
scene(16,'CASE 01：圏内なのに Attach 不可',TAG,(u,d,t)=>{
  K.bg('world',t,{dim:.45});
  lt_head(1,'海外で、圏内なのに Attach 不可','渡航先で、アンテナ表示ありのまま、データ通信不可。国内では正常だった');
  const py=112;
  lt_con(py,LT_C1,seg(u,1.2,6.2)*5,{t,hl:u>10.8?3:null,hlc:GOLD});
  // 症状の絵
  K.rings(120,520,t,TEAL,{max:70,a:seg(u,1,1.6)*.8,clip:[60,470,120,100]});
  K.tcu(120,520,{s:1.1,label:'組込 IoT 端末',a:seg(u,.8,1.4)});
  K.cell(340,520,{s:1.1,label:'基地局',a:seg(u,1,1.6)});
  K.link([[190,520],[280,520]],TEAL,{k:seg(u,1.4,2.2),arrow:1});
  K.cloud(560,520,{s:1.0,label:'データ通信',a:seg(u,1.4,2),on:.5});
  K.link([[400,520],[500,520]],RED,{dim:1,k:seg(u,2.4,3.2),a:seg(u,2.4,3)});
  K.cross(450,520,26,RED,seg(u,3.2,3.8));
  pill('アンテナ表示あり',230,640,GREEN,{size:17,a:seg(u,3.6,4.2)});
  pill('データ通信不可',450,640,RED,{size:17,a:seg(u,4.2,4.8)});
  // 考える間
  const th=seg(u,6.6,10.4);
  pill('どの一行が怪しい？',970,430,GOLD,{size:24,a:seg(u,6.4,7)*(1-seg(u,10.7,11.1))});
  lt_timer(970,540,seg(u,7.2,10.4),seg(u,7,7.5)*(1-seg(u,10.7,11.1)));
  if(u>10.8){const q=seg(u,10.8,11.4);K.burst(830,lt_ry(py,3),q,GOLD,{r:60});
    lt_note(py,3,'この行が、怪しい',  'hit',q);
    lt_card(700,400,540,250,GOLD,seg(u,11.4,12));
    txt('「このトラッキングエリアでは、',970,448,20,GOLD,{w:800,a:seg(u,11.8,12.4)});
    txt('ローミングが許可されない」という拒否',970,480,20,GOLD,{w:800,a:seg(u,11.8,12.4)});
    line(740,506,1200,506,DIM,1.5,{a:seg(u,12.6,13.2)});
    txt('疑う先：ローミング規制・協定・',970,546,18,INK,{w:700,a:seg(u,12.8,13.4)});
    txt('加入者のローミング許可',970,576,18,INK,{w:700,a:seg(u,12.8,13.4)});
    txt('（PLMN 単位の拒否なら #11）',970,620,16,DIM,{w:600,a:seg(u,14,14.6)})}
  lt_ex();
},'tense');
cap(.5,6.4,'ケース 1。海外で圏内なのに、データ通信ができない。');
cap(6.8,10.6,'どの一行が怪しい？ 自分で決めてみよう。');
cap(11,15.8,'答えは、ローミングを許さない、という拒否の一行。');
ev(2,'blip');ev(3.4,'no');ev(7.3,'tick');ev(8.4,'tick');ev(9.5,'tick');ev(10.9,'ding');ev(11.4,'ok');

// 5. CASE 01：ほかの行を読む ---------------------------------------------
scene(13,'CASE 01：ほかの行を読む',TAG,(u,d,t)=>{
  K.bg('grid',t);
  lt_head(1,'ほかの行にも、理由がある','正解の行だけでなく、外れた行が「なぜ違うか」まで読む');
  const py=112;
  lt_con(py,LT_C1,5,{t,hl:3,hlc:GOLD});
  const sc=seg(u,.8,10);   // 上から下へ、見ていく
  if(sc>0&&sc<1)lt_frame(py,Math.min(4,Math.floor(sc*5)),ltC,.9);
  lt_note(py,0,'無線は成立。ここは正常','ok',seg(u,1.6,2.2));
  lt_note(py,1,'要求自体は、正常','ok',seg(u,3,3.6));
  lt_note(py,2,'認証成功。SIM 故障説は消える','ok',seg(u,4.4,5));
  lt_note(py,3,'拒否。ここが本命','hit',seg(u,6,6.6));
  lt_note(py,4,'後始末。原因でなく結果','res',seg(u,7.8,8.4));
  // 手がかりの流れ
  K.steps(640,470,1160,[{label:['無線の','接続'],sub:'成立',col:GREEN},{label:['Attach','要求'],sub:'正常',col:GREEN},{label:['認証','応答'],sub:'成功',col:GREEN},{label:['Attach','Reject'],sub:'拒否',col:GOLD}],seg(u,1.6,6.6)*3.6,{t});
  pill('原因は、拒否の行。切断は、その結果',640,570,GOLD,{size:21,a:seg(u,9,9.8)});
  pill('正常な行は、正常と言い切る',640,630,GREEN,{size:21,a:seg(u,10.4,11.2)});
  lt_ex();
},'cool');
cap(.5,6.4,'外れた行にも、理由がある。無線も、認証も、正常だった。');
cap(6.8,12.6,'切断は、拒否のあとの後始末。原因ではなく、結果だ。');
ev(1.8,'ok');ev(3.2,'ok');ev(4.6,'ok');ev(6.2,'ding');ev(8,'tick');

// 6. CASE 04：流れて、考えて、光る ---------------------------------------
scene(16,'CASE 04：海外で VoLTE だけ失敗',TAG,(u,d,t)=>{
  K.bg('room',t,{dim:.35});
  lt_head(2,'海外で、VoLTE だけ失敗（S8HR）','データは快調。発信すると、すぐ切れる');
  const py=112;
  lt_con(py,LT_C4,seg(u,1.2,6.2)*5,{t,hl:u>10.8?2:null,hlc:GOLD});
  K.phone(120,520,{s:1.0,label:'渡航先の端末',bars:4,a:seg(u,.8,1.4)});
  K.cell(340,520,{s:1.0,label:'基地局',a:seg(u,1,1.6)});
  K.node(570,520,150,64,'IMS',{icon:'server',col:GOLD,a:seg(u,1.4,2)});
  K.link([[180,520],[280,520]],GREEN,{k:seg(u,1.6,2.4),arrow:1,dots:3,t});
  pill('データは快調',230,640,GREEN,{size:17,a:seg(u,2.6,3.2)});
  pill('発信すると即切断',450,640,RED,{size:17,a:seg(u,4.4,5)});
  pill('どの一行が怪しい？',970,430,GOLD,{size:24,a:seg(u,6.4,7)*(1-seg(u,10.7,11.1))});
  lt_timer(970,540,seg(u,7.2,10.4),seg(u,7,7.5)*(1-seg(u,10.7,11.1)));
  if(u>10.8){const q=seg(u,10.8,11.4);K.burst(830,lt_ry(py,2),q,GOLD,{r:60});
    lt_note(py,2,'この行が、怪しい','hit',q);
    lt_card(700,400,540,230,GOLD,seg(u,11.4,12));
    txt('488 Not Acceptable Here',970,446,24,GOLD,{w:800,a:seg(u,11.8,12.4)});
    txt('メディア折衝の不成立',970,486,20,INK,{w:800,a:seg(u,12.4,13)});
    line(740,512,1200,512,DIM,1.5,{a:seg(u,13,13.6)});
    txt('SDP のコーデック提示と、',970,548,18,INK,{w:700,a:seg(u,13.2,13.8)});
    txt('着側の許容が、噛み合っていない',970,578,18,INK,{w:700,a:seg(u,13.2,13.8)})}
  lt_ex();
},'tense');
cap(.5,6.4,'ケース 4。海外で、データは快調。VoLTE だけ失敗する。');
cap(6.8,10.6,'さあ、どの一行？ 一緒に考えよう。');
cap(11,15.8,'答えは 488。メディアの折衝が、成立していない。');
ev(2,'blip');ev(3.9,'no');ev(7.3,'tick');ev(8.4,'tick');ev(9.5,'tick');ev(10.9,'ding');ev(11.4,'ok');

// 7. CASE 04：488 を見たら、戻る ------------------------------------------
scene(12,'CASE 04：直前の INVITE へ戻る',TAG,(u,d,t)=>{
  K.bg('grid',t);
  lt_head(2,'488 を見たら、直前の INVITE へ戻る','結果の行から、要求の行へ。読む向きを逆にする');
  const py=112,y1=lt_ry(py,1),y2=lt_ry(py,2);
  lt_con(py,LT_C4,5,{t,hl:2,hlc:GOLD});
  [0,3,4].forEach(i=>lt_dim(py,i,seg(u,.8,1.4)));
  // 読む向き（ログの読み返し。やりとりの矢印ではない）
  const bk=seg(u,2,3.4);
  path([[834,y2],[852,y2],[852,y1],[836,y1]],bk,GOLD,3.5,{glow:GOLD});
  if(bk>.9)arrow(846,y1,834,y1,GOLD,{lw:3.5,h:11});
  lt_note(py,1,'ここへ読み返す（要求の行）','hit',seg(u,3.2,3.8));
  // 噛み合わない 2 枚
  const m=seg(u,4.6,6.4),j=seg(u,6.4,6.9);
  lt_card(120-(1-out(m))*80,400,420,170,GOLD,seg(u,4.4,5));
  txt('INVITE の SDP',330-(1-out(m))*80,432,20,GOLD,{w:800,a:seg(u,4.8,5.4)});
  txt('audio AMR-WB only',330-(1-out(m))*80,484,22,INK,{w:700,a:seg(u,5,5.6)});
  txt('no AMR-NB',330-(1-out(m))*80,522,20,DIM,{w:700,a:seg(u,5,5.6)});
  lt_card(740+(1-out(m))*80,400,420,170,TEAL,seg(u,4.4,5));
  txt('着側の許容',950+(1-out(m))*80,432,20,TEAL,{w:800,a:seg(u,4.8,5.4)});
  txt('提示と、噛み合っていない',950+(1-out(m))*80,490,20,INK,{w:700,a:seg(u,5.2,5.8)});
  txt('≠',640,485,64,RED,{w:900,a:j,glow:RED});
  K.burst(640,485,seg(u,6.4,7.1),RED);
  pill('488 を見たら、直前の INVITE の SDP へ戻る',640,630,GOLD,{size:21,a:seg(u,8.4,9.2)});
  lt_ex();
},'cool');
cap(.5,6.2,'488 を見たら、すぐ上の INVITE、要求の行へ戻る。');
cap(6.6,11.6,'提示したコーデックと、受ける側の許容がずれていた。');
ev(2.2,'whoosh');ev(3.4,'tick');ev(6.4,'no');ev(8.5,'ok');

// 8. CASE 05：流れて、考えて、光る ---------------------------------------
scene(16,'CASE 05：MT-SMS だけ届かない',TAG,(u,d,t)=>{
  K.bg('night',t,{dim:.2});
  lt_head(3,'MT-SMS だけ、届かない','MO-SMS は送れる。国内・combined attach 構成');
  const py=112;
  lt_con(py,LT_C5,seg(u,1.2,6.2)*5,{t,hl:u>10.8?3:null,hlc:GOLD});
  K.phone(150,520,{s:1.0,label:'端末',bars:4,a:seg(u,.8,1.4)});
  K.mail(420,520,{s:1.0,label:'SMS',a:seg(u,1,1.6)});
  check(260,520,26,GREEN,seg(u,2.4,3));pill('MO-SMS：送れる',240,640,GREEN,{size:17,a:seg(u,2.4,3)});
  K.cross(520,500,24,RED,seg(u,3.6,4.2));pill('MT-SMS：届かない',450,640,RED,{size:17,a:seg(u,3.8,4.4)});
  pill('どの一行が怪しい？',970,430,GOLD,{size:24,a:seg(u,6.4,7)*(1-seg(u,10.7,11.1))});
  lt_timer(970,540,seg(u,7.2,10.4),seg(u,7,7.5)*(1-seg(u,10.7,11.1)));
  // 答えの瞬間：まわりを暗くして、その行だけ描き直す
  if(u>10.8){const q=seg(u,10.8,11.6);K.spot(435,lt_ry(py,3),300,.72*q);
    rr(LT_X+3,lt_ry(py,3)-15,LT_W-6,30,5,{fill:'rgba(240,200,110,.22)',stroke:GOLD,lw:3,glow:GOLD,blur:14,a:q});
    lt_rowText(py,3,LT_C5,INK,q);
    K.burst(830,lt_ry(py,3),seg(u,10.8,11.5),GOLD,{r:60});
    lt_note(py,3,'この行が、怪しい','hit',q);
    lt_card(700,400,540,250,GOLD,seg(u,11.8,12.4));
    txt('端末が、呼び出しに応答していない',970,446,21,GOLD,{w:800,a:seg(u,12.2,12.8)});
    line(740,472,1200,472,DIM,1.5,{a:seg(u,12.8,13.4)});
    txt('長い eDRX / PSM 設定や電波状態など、',970,512,18,INK,{w:700,a:seg(u,13,13.6)});
    txt('端末側の到達性の問題',970,542,18,INK,{w:700,a:seg(u,13,13.6)});
    txt('ネットワークは、仕事をしている',970,600,18,GREEN,{w:800,a:seg(u,14.2,14.8)})}
  lt_ex();
},'tense');
cap(.5,6.4,'ケース 5。送る SMS は OK。受ける SMS だけ、届かない。');
cap(6.8,10.6,'さあ、どの一行？ 考えてみよう。');
cap(11,15.8,'答えは、呼び出しに端末が答えていない行。');
ev(2.6,'ok');ev(4,'no');ev(7.3,'tick');ev(8.4,'tick');ev(9.5,'tick');ev(10.9,'ding');ev(11.8,'ok');

// 9. CASE 05：正常な行を、正常と言い切る ---------------------------------
scene(14,'CASE 05：正常な行を、正常と言い切る',TAG,(u,d,t)=>{
  K.bg('desk',t,{dim:.35});
  lt_head(3,'正常な行を、正常と言い切る','怪しくない行にも、「なぜ正常か」がある');
  const py=112;
  lt_con(py,LT_C5,5,{t,hl:3,hlc:GOLD});
  const sc=seg(u,.8,9);
  if(sc>0&&sc<1)lt_frame(py,Math.min(4,Math.floor(sc*5)),GREEN,.9);
  lt_note(py,0,'連携の土台は、成立','ok',seg(u,1.4,2));
  lt_note(py,1,'SMSC は、SGs の経路に載せた','ok',seg(u,2.8,3.4));
  lt_note(py,2,'ページング送出までは、できている','ok',seg(u,4.2,4.8));
  lt_note(py,3,'端末が、応答していない','hit',seg(u,5.6,6.2));
  lt_note(py,4,'制度どおりの、後処理','ok',seg(u,7,7.6));
  K.steps(640,480,1160,[{label:['SGs の','関連付け'],sub:'成立',col:GREEN},{label:['SMSC の','受付'],sub:'経路へ',col:GREEN},{label:['ページング','送出'],sub:'済み',col:GREEN},{label:['端末の','応答'],sub:'なし',col:RED}],seg(u,1.4,6.4)*3.5,{t});
  pill('ネットワークは、仕事をしている',640,610,GREEN,{size:22,a:seg(u,8.4,9.2)});
  txt('「正常な行を正常と言い切れること」が実務の 8 割（章の言葉）',640,656,17,DIM,{w:600,a:seg(u,10.6,11.4)});
  K.stamp('正常と言い切る',1050,392,GREEN,seg(u,9.4,10),{size:28,fade:seg(u,12.4,13.2)});
  lt_ex();
},'bright');
cap(.5,6.4,'答えの行だけでなく、正常な行も読む。連携の土台は、成立している。');
cap(6.8,13.4,'呼び出しまでは、できている。ネットワークは、仕事をしている。');
ev(1.6,'ok');ev(3,'ok');ev(4.4,'ok');ev(5.8,'ding');ev(7.2,'ok');ev(9.4,'big');

// 10. 落とし穴：結果の行に引きずられる ------------------------------------
scene(13,'落とし穴：結果の行に引きずられる',TAG,(u,d,t)=>{
  K.bg('paper',t);
  txt('落とし穴：結果の行に、引きずられる',640,52,28,RED,{w:900,a:seg(u,0,.7)});
  const L=['NAS: Attach Accept (EPS only, TAU timer=54min)','','ESM: PDN Connectivity Reject — ESM Cause #27 (Missing or unknown APN)','ESM: retry (3rd) — same reject'];
  const py=100;
  K.console(LT_X,py,LT_W,62+30*4+14,L,seg(u,.8,3.6)*4,{size:LT_SZ,col:ltC,title:'ログの窓（章の架空ログ）',t,hl:u>4.4?2:null,hlc:RED});
  // 空き行：要求の行（章の文面にない行は、枠だけで示す）
  const y1=lt_ry(py,1);
  if(u>2)rr(LT_X+3,y1-15,LT_W-6,30,5,{stroke:GOLD,lw:2,dash:[8,6],a:seg(u,6,6.6)});
  txt('（Reject の手前にある、要求の行）',LT_X+18,y1,17,GOLD,{al:'left',w:700,a:seg(u,6,6.6)});
  lt_note(py,0,'在圏は成功。モビリティ管理は健全','ok',seg(u,2.4,3));
  lt_note(py,2,'重要な手がかりだが、結果','res',seg(u,4.6,5.2));
  lt_note(py,3,'再試行で直る障害ではない','res',seg(u,5.6,6.2));
  // 読み返す向き
  const bk=seg(u,6.8,8);const y2=lt_ry(py,2);
  path([[834,y2],[848,y2],[848,y1],[834,y1]],bk,GOLD,3.5,{glow:GOLD});if(bk>.9)arrow(842,y1,832,y1,GOLD,{lw:3.5,h:10});
  K.loupe(150,490,{s:1.4,a:seg(u,6.4,7),col:GOLD,label:'要求の行を読む'});
  lt_card(300,420,440,120,GOLD,seg(u,7.6,8.2));
  txt('投入した APN 文字列',520,452,19,GOLD,{w:800,a:seg(u,8,8.6)});
  txt('internnet',520,500,34,INK,{w:900,a:seg(u,8.2,8.8),glow:RED});
  K.stamp('原因は、手前',990,480,RED,seg(u,9.2,9.8),{size:30});
  pill('Cause #27 を見たら、要求の行に戻る',640,600,GOLD,{size:21,a:seg(u,10,10.8)});
  pill('章の答え：APN 文字列の typo',640,658,RED,{size:18,a:seg(u,10.8,11.6)});
  lt_ex('章の CASE 02 より');
},'tense');
cap(.5,6.2,'落とし穴。目はつい、エラーコードを探してしまう。');
cap(6.6,12.6,'でも原因は、手前の要求の値。Cause #27 を見たら、そこへ戻る。');
ev(1.2,'tick');ev(4.6,'no');ev(7,'whoosh');ev(8.7,'big');ev(10,'ok');

// 11. 落とし穴：言い切りすぎない ------------------------------------------
scene(13,'落とし穴：「成功」「見えない」を言い切らない',TAG,(u,d,t)=>{
  K.bg('desk',t,{dim:.35});
  txt('落とし穴：「成功」も「見えない」も、言い切らない',640,52,28,RED,{w:900,a:seg(u,0,.7)});
  const L=['Diameter S6a: AIR/AIA — Result-Code=2001 (SUCCESS)','GTPv2: (no Create Session Request observed)','GTPv2: Bearer QCI=5 (IMS signaling) — active'];
  const py=100;
  K.console(LT_X,py,LT_W,62+30*3+14,L,seg(u,.8,3)*3,{size:LT_SZ,col:ltC,title:'ログの窓（章の架空ログ）',t});
  const N=[['取得は成功。AKA の成功は別の証拠','成功の行は、その段階の成功まで'],['未確認','「見えない」は「無かった」と言い切れない'],['存在は確認ずみ','「ある」ことと「通じる」ことは別']];
  N.forEach((n,i)=>{const a=seg(u,3.4+i*2.2,4+i*2.2);lt_note(py,i,'','res',0);
    const y=lt_ry(py,i);line(850,y,866,y,GOLD,3,{a});K.fit(n[0],884,y,352,17,GOLD,{al:'left',w:700,a});
    pill(n[1],640,330+i*86,[GREEN,BLUE,TEAL][i],{size:22,a:seg(u,4.2+i*2.2,5+i*2.2)})});
  K.loupe(1100,520,{s:1.4,a:seg(u,2,2.6),col:GOLD,label:'どこまで言える？'});
  K.rings(1100,520,t,GOLD,{max:60,a:seg(u,2.6,3.2)*.6,clip:[1040,470,120,100]});
  pill('言えることを、言える範囲で書く',640,640,GOLD,{size:21,a:seg(u,10.4,11.2)});
  lt_ex('章の CASE 03・02・04 の行から');
},'tense');
cap(.5,6.2,'成功の一行も、どの段階の成功かを読む。');
cap(6.6,12.6,'見えていない、は「無かった」ではない。未確認と書く。');
ev(1.2,'tick');ev(4,'blip');ev(6.2,'blip');ev(8.4,'blip');ev(10.5,'ok');

// 12. まとめ ------------------------------------------------------------
scene(9,'',TAG,(u,d,t)=>{
  K.bg('grid',t);
  K.recap(u,['まず症状を読み、自分で一行を選んでみる','外れた行にも、なぜ違うか、理由がある','正常な行は、正常と言い切る','結果の行から、要求の行へ戻る'],{col:ltC});
},'bright');
cap(.5,8.5,'一行を選び、外れた行の理由も読む。正常は、正常と言い切る。');

// 13. しめ --------------------------------------------------------------
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'一行を選び、理由まで読む','ログ・トリアージ'),'bright');
cap(.5,7.5,'当てることより、理由まで読むこと。それが目を養う。');
cap(8,13.5,'次のログでも、一行ずつ。');ev(.6,'ding');
