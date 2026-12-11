// 3G停波を乗りこえる — 国・網・サービスごとに（路線8 つなぎ続ける）
// 筋：1 つの「国 × 網」の行を取り上げ、サービス（データ・SMS・音声・緊急通報）ごとに「いまどの道を通っているか」を
// ますに写し、止まったあとの「残る・消える・聞く」を塗り分け、対策を選び、試験と監視で確かめるまで。
const spC='#F2A65A';
const TAG=['SUNSET PLAN',spC];
const SP_OK=GREEN,SP_NG=RED,SP_Q=GOLD;
// ---- 台本内の小さな部品（sp 接頭辞）----
function sp_note(s,a=1){txt(s||'架空の 1 件の例',1244,702,14,DIM,{al:'right',w:700,a})}
function sp_head(n,s,sub,a=1){K.badge(String(n),66,48,spC,{r:22,fill:1,a});txt(s,102,46,28,INK,{al:'left',w:900,a});if(sub)txt(sub,102,78,17,DIM,{al:'left',w:700,a})}
function sp_rgba(c,a){const h=c.replace('#','');const v=[0,2,4].map(i=>parseInt(h.substr(i,2),16));return'rgba('+v.join(',')+','+a+')'}
function sp_mini(cx,gy,sc,o={}){x.save();x.translate(cx,gy);x.scale(sc,sc);car(0,0,Object.assign({lights:1},o));x.restore()}
// 国 × 網 × サービスの「ます」：行＝無線の網（3G / LTE / 5G）、列＝サービス
const SPG={x:150,y:170,lw:150,cw:210,hh:56,rh:104};
const SP_COLS=['データ','SMS','音声','緊急通報'],SP_ROWS=[['3G',GOLD],['LTE',BLUE],['5G',GREEN]];
function sp_cx(j){return SPG.x+SPG.lw+SPG.cw*(j+.5)}
function sp_cy(i){return SPG.y+SPG.hh+SPG.rh*(i+.5)}
function sp_grid(a,fills,dark){
  const W4=SPG.lw+SPG.cw*4,H4=SPG.hh+SPG.rh*3;
  rr(SPG.x,SPG.y,W4,H4,14,{fill:'rgba(8,16,30,.92)',stroke:sp_rgba(spC,.7),lw:2.5,a});
  SP_COLS.forEach((c,j)=>{txt(c,sp_cx(j),SPG.y+SPG.hh/2+1,23,INK,{w:800,a});if(j>0)line(SPG.x+SPG.lw+SPG.cw*j,SPG.y+8,SPG.x+SPG.lw+SPG.cw*j,SPG.y+H4-8,'rgba(147,160,181,.2)',1.5,{a})});
  line(SPG.x+3,SPG.y+SPG.hh,SPG.x+W4-3,SPG.y+SPG.hh,sp_rgba(spC,.7),2,{a});
  SP_ROWS.forEach((r,i)=>{const cy=sp_cy(i);txt(r[0],SPG.x+SPG.lw/2,cy,30,r[1],{w:900,a});if(i>0)line(SPG.x+10,cy-SPG.rh/2,SPG.x+W4-10,cy-SPG.rh/2,'rgba(147,160,181,.2)',1.5,{a})});
  (fills||[]).forEach(f=>{if(f.a<=0)return;rr(sp_cx(f.j)-SPG.cw/2+6,sp_cy(f.i)-SPG.rh/2+6,SPG.cw-12,SPG.rh-12,10,{fill:sp_rgba(f.col,.2),stroke:f.col,lw:2.5,a:f.a*a})});
  if(dark>0){const y0=sp_cy(0)-SPG.rh/2;rr(SPG.x+4,y0+2,W4-8,SPG.rh-4,10,{fill:'rgba(2,4,10,.78)',a:dark});
    for(let k=0;k<14;k++){const lx=SPG.x+30+k*66;line(lx,y0+SPG.rh-8,lx+36,y0+8,'rgba(147,160,181,.25)',2,{a:dark})}}
}
function sp_tok(s,i,j,col,a=1,dy=0,dx=0){const cx=sp_cx(j)+dx,cy=sp_cy(i)+dy,w=tw(s,20,800)+30;rr(cx-w/2,cy-22,w,44,22,{fill:'rgba(6,12,24,.96)',stroke:col,lw:2.5,a,glow:col,blur:10});txt(s,cx,cy+1,20,col,{w:800,a})}

// 1. 題 ----------------------------------------------------------------
scene(7,'',TAG,(u,d,t)=>{
  K.bg('grid',t);
  const a=seg(u,.4,1.4);
  title('3G 停波を乗りこえる','国・網・サービスごとに',a,{y:230,size:68,k:'洗い出しと、計画の進め方',kc:spC});
  const col=[BLUE,GOLD,TEAL,RED];
  for(let i=0;i<3;i++)for(let j=0;j<4;j++){const n=i*4+j,b=out(seg(u,1.2+n*.12,1.7+n*.12)),bad=(i===0&&j>=2)||(i===1&&j===1);
    const c=u>4.2&&bad?RED:(u>4.2?GREEN:spC);
    rr(450+j*94,420+i*54,86,46,8,{fill:sp_rgba(c,.2),stroke:c,lw:2.2,a:b})}
},'cool');
cap(.5,6.5,'3G が止まる日に、備える。国・網・サービスの、ますを埋めていこう。');ev(.6,'ding');ev(4.3,'blip');

// 2. つかみ：動く時計がいくつもある ----------------------------------------
scene(13,'停波は、1 つの年では決まらない',TAG,(u,d,t)=>{
  K.bg('grid',t);
  const ca=out(seg(u,.3,1));
  rr(430,100,420,76,16,{fill:'rgba(8,16,30,.94)',stroke:DIM,lw:3,a:ca});
  txt('一枚の「停波年」',640,138,30,INK,{w:900,a:ca});
  K.cross(862,138,34,RED,seg(u,3.2,3.8));line(440,138,840,138,RED,4,{a:seg(u,3.2,3.8)});
  const L=['国の方針','事業者の停波','ローミング','2G の残存','IMS 対応','端末の規制'];
  L.forEach((s,i)=>{const a=seg(u,1+i*.3,1.6+i*.3),sp=.35+i*.17;
    K.clock(150+i*196,380,{s:1.25,label:s,h:(2.5+i*1.9+t*sp)%12,a})});
  pill('別々に、動いている',640,520,spC,{size:22,a:seg(u,4.4,5)});
  pill('日付は、あとから変わりうる',640,578,GOLD,{size:20,a:seg(u,7,7.6)});
  pill('この章は、停波日を断定する一覧ではなく、移行の手順',640,636,GREEN,{size:19,a:seg(u,9.6,10.2)});
},'tense');
cap(.5,6.4,'停波は、1 つの年では決まらない。動く時計が、いくつもある。');
cap(6.8,12.8,'だから「国・網・サービス」のますごとに、確かめて持つ。');
ev(1,'tick');ev(3.4,'no');ev(7.2,'blip');

// 3. 市場台帳 ＋ 越境 ----------------------------------------------------
scene(13,'1 行 ＝ 1 つの国と網',TAG,(u,d,t)=>{
  K.bg('world',t,{dim:.35});
  K.zone(90,92,470,190,'A 国',TEAL,{a:seg(u,.2,.8),fill:'rgba(92,195,199,.05)'});
  K.zone(720,92,470,190,'B 国',BLUE,{a:seg(u,.2,.8),fill:'rgba(127,168,245,.05)'});
  const p=ease(seg(u,3.5,6.5));
  sp_mini(250+p*730,262,.5,{});
  if(u<3.5)K.rings(250,200,t,TEAL,{max:60,a:.5,clip:[200,190,100,80]});
  const rows=[['A 国 ／ ある網'],['A 国 ／ 別の網'],['B 国 ／ 訪問網']];
  const k=2+seg(u,6.4,7.2);
  const T=K.table(120,310,{cols:[{label:['国・事業者','訪問網'],w:220},{label:['公式の根拠','最終確認日'],w:200},{label:['サービス別','別々のセル'],w:200},{label:['TCU・FW','profile'],w:200},{label:['期限・対応','残存台数'],w:220}],
    rows:[['A 国 ／ ある網','','','',''],['A 国 ／ 別の網','','','',''],['B 国 ／ 訪問網','','','','']],k:k*1,rowH:44,hdrH:62,size:19,col:spC,hl:u>7?[[2,0,GOLD]]:[]});
  for(let i=0;i<3;i++)for(let c=1;c<5;c++){const s=seg(u,8+c*.4+i*.15,8.5+c*.4+i*.15)*(i<2||u>7?1:0);if(s>0)check(T.colX(c)+T.colW(c)/2,T.rowY(i),22,GREEN,s*(i===2?seg(u,7,7.4):1))}
  pill('旅先の国も、1 行',T.colX(0)+T.colW(0)/2,T.rowY(2)+44,GOLD,{size:17,a:seg(u,7,7.6)});
  pill('サービスごとに、別のセルで書く',640,600,spC,{size:21,a:seg(u,10.6,11.2)});
  sp_note('行の中身は説明用',seg(u,0,.5));
},'cool');
cap(.5,6.4,'台帳は、1 行が、1 つの国と網。売った国も、走る国も、書く。');
cap(6.8,12.6,'根拠と確認日、サービス別、試験した版、期限まで。');
ev(1,'tick');ev(6.6,'blip');for(let i=0;i<4;i++)ev(8.4+i*.5,'tick');

// 4. 段取りの全体 ---------------------------------------------------------
scene(11,'洗い出して、選んで、確かめる',TAG,(u,d,t)=>{
  K.bg('paper',t);
  txt('5 つの段取りを、どの市場にも当てはめる',640,64,30,INK,{w:900,a:seg(u,0,.7)});
  const items=[{label:['車両を','棚卸し'],sub:'数える'},{label:['経路を','確かめる'],sub:'trace'},{label:['対策を','選ぶ'],sub:'候補'},{label:['代表で','試す'],sub:'試験'},{label:['前後を','見守る'],sub:'監視'}];
  K.steps(640,230,1180,items,seg(u,1,8)*5,{t});
  const n=seg(u,2.5,9)*12;
  ['データ','SMS','音声','緊急'].forEach((s,j)=>txt(s,520+j*130,396,18,INK,{w:800,a:seg(u,1.5,2.2)}));
  ['ある網','別の網','訪問網'].forEach((s,i)=>txt(s,380,448+i*52,18,INK,{w:800,al:'right',a:seg(u,1.5,2.2)}));
  for(let i=0;i<3;i++)for(let j=0;j<4;j++){const idx=i*4+j,l=clamp(n-idx),c=l>0?spC:DIM;rr(460+j*130,426+i*52,120,44,8,{fill:sp_rgba(c,l>0?.25:.05),stroke:c,lw:2.2,a:.4+.6*Math.min(1,l*2)});if(l>=1)check(520+j*130,448+i*52,18,GREEN,1)}
  pill('ますを 1 つずつ、洗い出して、塗り分ける',640,630,spC,{size:21,a:seg(u,9,9.7)});
},'cool');
cap(.5,5.8,'段取りは、5 つ。数える、確かめる、選ぶ、試す、見守る。');
cap(6.2,10.6,'この順番を、どの市場にも当てはめる。');
for(let i=0;i<5;i++)ev(1.4+i*1.4,'tick');

// 5. ① 棚卸し -------------------------------------------------------------
scene(14,'① 全車両を棚卸しする',TAG,(u,d,t)=>{
  K.bg('grid',t);
  sp_head(1,'車両を、4 つの軸で数える','ハード・FW・profile・市場');
  ['ハード','FW','profile','市場'].forEach((s,i)=>pill(s,110+i*150,150,[BLUE,GOLD,GREEN,TEAL][i],{size:20,a:seg(u,.8+i*.3,1.4+i*.3)}));
  const grp=[0,0,0,0,0,1,1,1,1,2,2,2],G=[BLUE,GOLD,GREEN],bins=[60,260,460];
  const cnt=[0,0,0];
  grp.forEach((g,i)=>{const kk=cnt[g]++;
    const sx=100+(i%6)*92+((i*37)%17),sy=230+Math.floor(i/6)*46+((i*23)%13);
    const tx=bins[g]+36+(kk%3)*48,ty=470+Math.floor(kk/3)*44;
    const p=ease(seg(u,3+i*.25,4.2+i*.25));
    const jy=p>0&&p<1?-Math.sin(p*Math.PI)*40:0;
    circ(sx+(tx-sx)*p,sy+(ty-sy)*p+jy,14,G[g],{a:seg(u,1.4+i*.05,2+i*.05),glow:G[g],blur:8})});
  [['組 ①',0],['組 ②',1],['組 ③',2]].forEach((b,i)=>{const a=seg(u,2,2.8);rr(bins[i],410,170,170,14,{stroke:G[i],lw:2.5,fill:sp_rgba(G[i],.07),a});txt(b[0],bins[i]+85,592,20,G[i],{w:800,a})});
  txt('残る期間（利用寿命）',960,168,22,INK,{w:800,a:seg(u,6.8,7.4)});
  K.bars(720,200,470,260,[{label:'組 ①',v:.82,col:BLUE},{label:'組 ②',v:.5,col:GOLD},{label:'組 ③',v:.28,col:GREEN}],seg(u,7,10),{demo:true,a:seg(u,6.8,7.4)});
  pill('残存台数と、利用寿命を見積もる',640,650,spC,{size:21,a:seg(u,10.6,11.3)});
},'cool');
cap(.5,6.4,'まず、車を数える。ハード、FW、profile、市場の組で分ける。');
cap(6.8,13,'組ごとに、あと何台、あと何年走るかを見積もる。');
ev(1,'tick');for(let i=0;i<4;i++)ev(3.2+i*1.5,'tick');ev(8,'blip');

// 6. ② trace で確かめる ----------------------------------------------------
scene(14,'② 実際の経路を、trace で確かめる',TAG,(u,d,t)=>{
  K.bg('room',t,{dim:.35});
  sp_head(2,'実際の経路を、確かめる','カタログではなく、流れた道を見る');
  const L=['$ データの経路を見る','LTE で接続','$ SMS の経路を見る','SGs の経路を使う','$ 通常音声の経路を見る','CSFB で 3G へ移る','$ 緊急通報の経路を見る','CS 音声 ＋ in-band MSD'];
  K.console(40,120,700,360,L,seg(u,1.2,10)*L.length,{title:'確認の窓 — 実際の経路（架空の例）',col:spC,t,size:19,hl:u>10.4?[5,7]:null,hlc:RED});
  K.doc(960,230,{s:1.2,lines:5,label:'製品カタログ',a:seg(u,2,2.6)});
  K.cross(960,230,56,RED,seg(u,6.5,7.1));
  pill('これだけで、決めない',960,360,RED,{size:19,a:seg(u,7.2,7.8)});
  const lp=seg(u,1.2,10);
  K.loupe(716,190+lp*250,{s:.9,a:seg(u,1.2,1.8)});
  pill('流れた道を、ますに写す',640,640,spC,{size:21,a:seg(u,11,11.7)});
  sp_note();
},'cool');
cap(.5,6.4,'次に、各サービスの経路を、trace で確かめる。');
cap(6.8,13.2,'製品カタログだけで、推定しない。流れた道を、見る。');
ev(1.4,'tick');ev(3.2,'ok');ev(5,'ok');ev(7,'no');

// 7. ますに写す（いま） ----------------------------------------------------
scene(14,'② 道を、ますに写す',TAG,(u,d,t)=>{
  K.bg('grid',t);
  sp_head(2,'道を、ますに写す','A 国 ／ ある網 の 1 行（架空の例）');
  sp_grid(seg(u,.3,1),[]);
  sp_tok('LTE',1,0,BLUE,seg(u,2,2.6),0);
  sp_tok('SGs',1,1,GOLD,seg(u,4,4.6));
  sp_tok('CSFB',1,2,TEAL,seg(u,6,6.6),(1-ease(seg(u,7,8.2)))*0-ease(seg(u,7,8.2))*SPG.rh);
  if(u>7&&u<8.4)arrow(sp_cx(2),sp_cy(1)-26,sp_cx(2),sp_cy(1)-SPG.rh+30,TEAL,{lw:3,dash:[6,5],a:seg(u,7,7.4)});
  sp_tok('CS ＋ MSD',0,3,RED,seg(u,9.2,9.8));
  K.burst(sp_cx(0),sp_cy(1),seg(u,2.2,2.9),BLUE);K.burst(sp_cx(2),sp_cy(0),seg(u,8.2,8.9),TEAL);K.burst(sp_cx(3),sp_cy(0),seg(u,9.6,10.3),RED);
  txt('通話のときに 3G へ',sp_cx(2),sp_cy(1)+36,17,TEAL,{w:700,a:seg(u,8.4,9)});
  pill('サービスごとに、別のセル',640,640,spC,{size:21,a:seg(u,11,11.7)});
  sp_note();
},'cool');
cap(.5,6.4,'この例では、データは LTE。SMS は SGs の道を使う。');
cap(6.8,13,'通話は 3G へ移り、緊急通報は 3G の音声に頼る。');
ev(2.2,'ok');ev(4.2,'ok');ev(7.2,'whoosh');ev(8.3,'ok');ev(9.6,'alarm');

// 8. 止まったあとを塗り分ける ------------------------------------------------
scene(14,'② 止まったあとを、塗り分ける',TAG,(u,d,t)=>{
  K.bg('grid',t);
  const fills=[{i:1,j:0,col:SP_OK,a:seg(u,3.4,4)},{i:0,j:2,col:SP_NG,a:seg(u,5.2,5.8)},{i:0,j:3,col:SP_NG,a:seg(u,6.4,7)},{i:1,j:1,col:SP_Q,a:seg(u,7.6,8.2)}];
  const cz=seg(u,8,9.6),cb=seg(u,11.4,12.6),pk=cz-cb;
  K.camTo(pk,[640,360,1],[sp_cx(1),sp_cy(1)+20,1.6],()=>{
    K.bg('grid',t);
    sp_grid(1,fills,seg(u,1.4,2.6));
    sp_tok('LTE',1,0,BLUE);sp_tok('SGs',1,1,GOLD);
    sp_tok('CSFB',0,2,TEAL,1-seg(u,5.2,5.8)*.6);sp_tok('CS ＋ MSD',0,3,RED,1-seg(u,6.4,7)*.6);
    if(u>3.4)check(sp_cx(0)+78,sp_cy(1),24,GREEN,seg(u,3.4,4));
    K.cross(sp_cx(2)+90,sp_cy(0),26,RED,seg(u,5.2,5.8));K.cross(sp_cx(3)+92,sp_cy(0),26,RED,seg(u,6.4,7));
    txt('？',sp_cx(1)+84,sp_cy(1),34,GOLD,{w:900,a:seg(u,7.6,8.2)});
    K.burst(sp_cx(2),sp_cy(0),seg(u,5.2,6),RED);K.burst(sp_cx(3),sp_cy(0),seg(u,6.4,7.2),RED);
  });
  sp_head(2,'止まったあとを、塗り分ける','残る ／ 消える ／ 聞く',1-Math.min(1,pk*4));
  txt('3G 無線が止まる',SPG.x+SPG.lw+SPG.cw,sp_cy(0),19,RED,{w:800,a:seg(u,2,2.8)*(1-pk)});
  if(pk<.05){[['残る',SP_OK,330],['消える',SP_NG,560],['聞く',SP_Q,790]].forEach((l,i)=>{const a=seg(u,3.4+i*2,4+i*2);circ(l[2],590,10,l[1],{a});txt(l[0],l[2]+20,590,19,INK,{al:'left',w:800,a})})}
  if(pk>.7)pill('SGs の相手の装置は、止めるのか。事業者に聞く',640,640,GOLD,{size:20,a:seg(u,9,9.6)*(1-cb)});
  if(pk<.05)pill('消えるますは、代わりの道を用意する',640,646,spC,{size:21,a:seg(u,12.6,13.2)});
  sp_note();
},'tense');
cap(.5,6.4,'この例では、3G の無線が止まると、通話と緊急通報の道が消える。');
cap(6.8,9.8,'SMS は、聞かないと分からない。');
cap(10.2,13.6,'残る、消える、聞く。ますを塗り分ける。');
ev(1.6,'down');ev(3.6,'ok');ev(5.4,'no');ev(6.6,'no');ev(7.8,'blip');

// 9. 落とし穴：LTE 表示でも ------------------------------------------------
scene(13,'落とし穴 ＝ LTE と出ていても、安心ではない',TAG,(u,d,t)=>{
  K.bg('night',t,{dim:.15});
  txt('落とし穴：LTE と出ていても、安心ではない',640,56,27,RED,{w:900,a:seg(u,0,.7)});
  K.phone(150,350,{s:1.2,label:'端末',bars:4,a:seg(u,.5,1.1)});
  pill('LTE',150,250,GREEN,{size:22,a:seg(u,1,1.6)});
  const off=seg(u,7,8);
  K.cell(560,230,{s:1.2,label:'LTE の網',a:seg(u,1.2,1.8)});
  K.cell(560,490,{s:1.2,label:'3G の網',on:1-off,a:seg(u,1.4,2),col:GOLD});
  K.cloud(1040,230,{s:1.1,label:'サーバー',a:seg(u,1.6,2.2)});
  K.operator(1040,490,{s:1.1,label:'緊急の窓口',a:seg(u,1.8,2.4)});
  K.link([[220,330],[490,240]],GREEN,{k:seg(u,2.4,3.4),arrow:1});
  K.link([[630,230],[960,230]],GREEN,{k:seg(u,3.4,4.4),arrow:1});
  K.flowDots([[630,230],[960,230]],t,GREEN,{a:seg(u,4.4,5)*(1),n:3});
  txt('データ',400,308,19,GREEN,{w:800,a:seg(u,3.4,4)});
  K.link([[220,380],[490,480]],RED,{k:seg(u,4.6,5.6),arrow:1,a:1});
  K.link([[630,490],[960,490]],RED,{k:seg(u,5.6,6.6),dim:off>0?1:0,a:1});
  txt('緊急通報',400,494,19,RED,{w:800,a:seg(u,4.8,5.4)});
  K.cross(800,490,44,RED,seg(u,8,8.6));K.burst(800,490,seg(u,8,8.8),RED);
  pill('表示では、分からない',640,600,GOLD,{size:22,a:seg(u,9.2,9.8)});
  pill('サービスごとに、道を確かめる',640,654,spC,{size:21,a:seg(u,11,11.6)});
  sp_note();
},'tense');
cap(.5,6.4,'LTE と出ていても、緊急通報が 3G に頼る端末の例がある。');
cap(6.8,12.4,'表示では分からない。サービスごとに、道を確かめる。');
ev(2.6,'tick');ev(4.2,'ok');ev(5.8,'alarm');ev(8,'no');

// 10. 落とし穴：SGs と 3G 無線 --------------------------------------------
scene(13,'落とし穴 ＝ SGs と 3G 無線は、同じ事象ではない',TAG,(u,d,t)=>{
  K.bg('room',t,{dim:.3});
  txt('落とし穴：SGs と 3G 無線は、同じではない',640,56,27,RED,{w:900,a:seg(u,0,.7)});
  const r1=seg(u,2.4,3.2),r2=seg(u,7.8,8.6);
  K.zone(60,110,300,200,'3G の無線',GOLD,{a:seg(u,.4,1),fill:'rgba(217,184,74,.05)'});
  K.cell(210,210,{s:1,label:'3G 無線',a:.9-r1*.65,on:1-r1,col:GOLD});
  K.zone(460,110,330,200,'CS の側',TEAL,{a:seg(u,.6,1.2),fill:'rgba(92,195,199,.05)'});
  K.node(625,215,220,70,'MSC/VLR',{icon:'server',col:TEAL,sub:'CS の装置',a:seg(u,.8,1.4)*(1-r2*.6),dim:r2});
  K.zone(890,110,330,200,'LTE の側',BLUE,{a:seg(u,.8,1.4),fill:'rgba(127,168,245,.05)'});
  K.node(1055,215,220,70,'MME',{icon:'db',col:BLUE,sub:'登録の係',a:seg(u,1,1.6)});
  const pts=[[735,215],[945,215]];
  K.link(pts,GOLD,{k:seg(u,1.4,2.4),a:1-r2*.5});
  txt('SGs',840,180,22,GOLD,{w:900,a:seg(u,1.8,2.4)});
  K.flowDots(pts,t,GOLD2,{n:4,a:seg(u,2.4,3)*(1-seg(u,7.8,8.2))});
  K.cross(210,210,52,RED,r1);
  K.cross(840,215,44,RED,r2);
  pill('無線を止めても、MSC/VLR が残る構成はあり得る',420,380,GREEN,{size:20,a:seg(u,4,4.7)*(1-seg(u,7.4,7.9))});
  pill('MSC や SGs をやめれば、SMS に影響する',820,380,RED,{size:20,a:seg(u,9,9.7)});
  txt('SMS が通る道の候補',640,470,20,INK,{w:800,a:seg(u,9.6,10.2)});
  ['SGs','SGd','IMS','5G NAS'].forEach((s,i)=>pill(s,400+i*160,520,spC,{size:20,a:seg(u,10+i*.25,10.6+i*.25)}));
  pill('何を止めるのか、構成要素ごとに聞く',640,610,GOLD,{size:21,a:seg(u,11.4,12)});
},'tense');
cap(.5,6.4,'3G の無線を止めても、SMS の道が残る構成はあり得る。');
cap(6.8,12.6,'逆に、MSC や SGs をやめれば、影響する。事業者に聞く。');
ev(2.6,'down');ev(4.2,'ok');ev(8,'no');

// 11. ③ 対策を選ぶ ---------------------------------------------------------
scene(13,'③ 対策を選ぶ',TAG,(u,d,t)=>{
  K.bg('paper',t);
  sp_head(3,'対策を選ぶ','消える道の、代わりを決める');
  [['代替の網',BLUE],['新しい FW',GOLD],['profile の変更',GREEN],['ハードの交換',TEAL]].forEach((c,i)=>pill(c[0],200+i*270,140,c[1],{size:21,a:seg(u,.6+i*.35,1.2+i*.35)}));
  pill('直せない車は、別に整理する',640,200,RED,{size:19,a:seg(u,2.4,3)});
  const [Lr,Rr]=K.split(seg(u,3,3.8),{lt:'端末の側の準備',rt:'通信事業者の側の準備',lc:BLUE,rc:TEAL,y0:240,y1:575});
  const A=['VoLTE・IMS に対応','事業者の構成に合わせる','音声 codec と、緊急の動き'],B=['IMS の加入とルート','ローミング','端末の承認'];
  A.forEach((s,i)=>{const t0=4.2+i*1.9,a=seg(u,t0,t0+.5);txt(s,Lr[0]+50,Lr[1]+40+i*72,21,INK,{al:'left',w:700,a});txt(B[i],Rr[0]+50,Rr[1]+40+i*72,21,INK,{al:'left',w:700,a:seg(u,t0+.5,t0+1)});
    check(Lr[0]+20,Lr[1]+40+i*72,20,GREEN,seg(u,t0+.3,t0+.8));check(Rr[0]+20,Rr[1]+40+i*72,20,GREEN,seg(u,t0+.8,t0+1.3))});
  pill('回復用 profile の道も、LTE 以降で確保',640,630,GOLD,{size:20,a:seg(u,10.6,11.3)});
  txt('通常音声の例',1060,200,18,DIM,{w:700,a:seg(u,3.6,4.2)});
},'cool');
cap(.5,6.4,'消える道には、代わりを選ぶ。新しい FW、profile、ハードの交換。');
cap(6.8,12.6,'端末の側と、網の側。両方の準備を、確かめて選ぶ。');
ev(1,'tick');ev(4.7,'ok');ev(6.6,'ok');ev(8.5,'ok');

// 12. ④⑤ 試験と見守り ------------------------------------------------------
scene(14,'④ 代表で試し、⑤ 前後を見守る',TAG,(u,d,t)=>{
  K.bg('grid',t);
  sp_head(4,'代表で試し、前後を見守る','段階的に更新する');
  txt('試す場面',300,130,23,spC,{w:900,a:seg(u,.6,1.2)});
  K.checklist(50,160,500,['代表の国','高リスクの組合せ','電源が切れたとき','圏外に出たとき','ローミング中'],seg(u,1.2,6.5)*5,{rowH:76,col:GREEN});
  txt('停波の前後',900,130,23,spC,{w:900,a:seg(u,6.4,7)});
  K.gauge(780,370,115,.9*ease(seg(u,7,9))-.1*seg(u,10,11),'接続率',{rev:true,val:u>7?'見守り中':'',a:seg(u,6.6,7.2)});
  K.gauge(1050,370,115,.12+.1*seg(u,10,11),'エラー',{val:u>7?'見守り中':'',a:seg(u,6.8,7.4)});
  pill('利用者への案内・交換・残存車の支援',900,590,GOLD,{size:19,a:seg(u,11,11.7)});
  pill('一度に変えず、少しずつ更新',300,620,GREEN,{size:19,a:seg(u,9.6,10.3)});
  txt('図は説明用のイメージ',1244,702,14,DIM,{al:'right',w:700});
},'cool');
cap(.5,6.4,'代表の国と、危ない組合せで試す。電源断、圏外、ローミングも。');
cap(6.8,13.2,'停波の前後は、エラーと接続率を見守る。');
for(let i=0;i<5;i++)ev(1.6+i*1,'tick');ev(8,'blip');

// 13. まとめ ----------------------------------------------------------------
scene(10,'',TAG,(u,d,t)=>{
  K.bg('grid',t);
  K.recap(u,['停波年 1 枚ではなく、国・網・サービスのますで持つ','数えて、trace で、実際の経路をますに写す','残る・消える・聞くを塗り分け、対策を選ぶ','代表で試し、停波の前後も見守る'],{col:spC});
},'bright');
cap(.5,9,'ますで持ち、経路を写し、塗り分けて、選び、試して、見守る。');

// 14. しめ ------------------------------------------------------------------
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'止まる日は、備える日','3G 停波：国・網・サービスごとに'),'bright');
cap(.5,7.5,'一枚の停波年ではなく、ますを、一つずつ埋めていく。');
cap(8,13.5,'全市場に使える、移行の手順だ。');ev(.6,'ding');
