// マッチングエンジン — 板の持ち方と、処理の順序（取引所の金利デリバティブ 第 19 章）
// 筋：架空の板（買いの段 2 つ・売りの段 1 つ）と、受付の順に届く 6 件の架空の注文を、最後まで追う。
//   受付の順に 1 列 → 板の持ち方（価格の段 × 待ち行列）→ 価格優先 → 時間優先の配分 → つまみ（売りの数量）
//   → 訂正で順番を失う（もしも）→ プロラタとの見くらべ → 約定の通知と相場配信 → 決定性（同じ入力→同じ結果）
//   → 落とし穴（受付の順・速さ）→ 障害のあと
const TAG=['MATCHING ENGINE',TEAL];

// ---------------------------------------------------------------- 前提（画面の数字はすべてここから計算する）
const ME_PRICES=[140.01,140.00,139.99,139.98];                 // 板の梯子に出す値段（上が高い）
const ME_ORDERS=[                                              // 受付の順（通し番号 id）。すべて架空
  {id:1,who:'D',side:'B',px:139.98,q:500},
  {id:2,who:'A',side:'B',px:139.99,q:100},
  {id:3,who:'E',side:'S',px:140.01,q:50},
  {id:4,who:'B',side:'B',px:139.99,q:300},
  {id:5,who:'F',side:'S',px:140.01,q:100},
  {id:6,who:'C',side:'S',px:139.99,q:250}];
const ME_AMEND_Q=150;                                          // 「もし」：A が数量を 100 → 150 に増やす訂正
const me_k=p=>Math.round(p*100);                               // 値段を整数（1/100）にして比べる
const me_p=v=>v.toFixed(2);

// ---- 小さな突き合わせの関数（価格優先・時間優先。FIFO）
function me_clone(b){return {seq:b.seq,bids:b.bids.map(o=>Object.assign({},o)),asks:b.asks.map(o=>Object.assign({},o))}}
function me_add(b,m){                                           // 注文 1 件を板に当てる。戻り値：約定の列と、板に載る残り
  const S=m.side==='S',opp=S?b.bids:b.asks;let q=m.q;const F=[];
  const ord=opp.slice().sort((p,r)=>(S?me_k(r.px)-me_k(p.px):me_k(p.px)-me_k(r.px))||p.seq-r.seq);
  for(const r of ord){if(q<=0)break;if(S?me_k(r.px)<me_k(m.px):me_k(r.px)>me_k(m.px))break;
    const f=Math.min(q,r.q);F.push({no:r.no,who:r.who,px:r.px,q:f});r.q-=f;q-=f}
  if(S)b.bids=b.bids.filter(r=>r.q>0);else b.asks=b.asks.filter(r=>r.q>0);
  if(q>0)(S?b.asks:b.bids).push({no:m.id,who:m.who,side:m.side,px:m.px,q,seq:++b.seq});
  return {fills:F,rest:q}}
function me_amend(b,m){                                         // 訂正：数量を増やすと、受付の順の最後に回る
  const r=b.bids.concat(b.asks).find(o=>o.who===m.who);
  if(m.q>r.q){r.q=m.q;r.no=m.id;r.seq=++b.seq}else r.q=m.q;
  return {fills:[],rest:0}}
function me_run(list,n){const b={seq:0,bids:[],asks:[]},R=[];list.slice(0,n==null?list.length:n).forEach(m=>R.push(m.amend?me_amend(b,m):me_add(b,m)));return {b,R}}
const me_lvl=(arr,p)=>arr.filter(o=>me_k(o.px)===me_k(p)).sort((a,b)=>a.seq-b.seq);   // 1 つの段の待ち行列
const me_sum=a=>a.reduce((s,o)=>s+o.q,0);
const me_prorata=(L,Q)=>{                                       // プロラタ：式どおりの配分、切り捨て、余りを到着の順に 1 枚ずつ
  const T=me_sum(L),raw=L.map(o=>Q*o.q/T),fl=raw.map(Math.floor);let rem=Q-fl.reduce((s,v)=>s+v,0);
  const fin=fl.map((v,i)=>v+(i<rem?1:0));return {T,raw,fl,rem,fin}};

const ME_R5=me_run(ME_ORDERS,5),ME_B5=ME_R5.b;                  // C が来る前の板（#1〜#5）
const ME_R6=me_run(ME_ORDERS,6),ME_B6=ME_R6.b,ME_F6=ME_R6.R[5].fills;   // C が来たあと
const ME_C=ME_ORDERS[5];
const ME_QA=me_lvl(ME_B5.bids,139.99);                          // 139.99 の待ち行列（A、B）
const ME_LV0=me_sum(ME_QA),ME_LV1=me_sum(me_lvl(ME_B6.bids,139.99));   // 段の数量：400 → 150
const ME_FA=ME_F6[0].q,ME_FB=ME_F6[1].q,ME_FT=ME_FA+ME_FB;       // A、B への配分と合計
const ME_BREST=me_lvl(ME_B6.bids,139.99)[0].q;                  // B の残り
// 「もし」：C が来る前に A が数量を増やす訂正（受付 #6）、そのあと C（#7）
const ME_ORDERS_V=ME_ORDERS.slice(0,5).concat([{id:6,who:'A',amend:true,q:ME_AMEND_Q},Object.assign({},ME_C,{id:7})]);
const ME_RV=me_run(ME_ORDERS_V,6),ME_BV=ME_RV.b;                // 訂正のあとの板
const ME_RV7=me_run(ME_ORDERS_V,7),ME_FV=ME_RV7.R[6].fills;     // 訂正のあとに C が来た結果
const ME_BVG=me_clone(ME_B5);ME_BVG.bids.find(o=>o.who==='A').q=ME_AMEND_Q;   // 訂正の途中（数量だけ増えた、順番は前のまま）
// 入れ替え：A と B の受付の順を逆にした入力（決定性の場面）
const ME_ORDERS_S=[ME_ORDERS[0],Object.assign({},ME_ORDERS[3],{id:2}),ME_ORDERS[2],Object.assign({},ME_ORDERS[1],{id:4}),ME_ORDERS[4],ME_ORDERS[5]];
const ME_RS=me_run(ME_ORDERS_S,6);
const me_sumTxt=(R6)=>R6.R[5].fills.map(f=>f.who+' '+f.q).join(' ／ ');
const me_leftTxt=(b)=>me_lvl(b.bids,139.99).map(o=>o.who+' '+o.q).join(' → ');
const ME_PR=me_prorata(ME_QA,ME_C.q);                           // プロラタ（簡略の置き方）
const me_note=a=>txt('説明用の例（架空の板・架空の注文）',1240,702,14,DIM,{al:'right',a:a==null?1:a});
const me_who=w=>w+' 社';

// ---------------------------------------------------------------- 板の梯子（価格の段 × 待ち行列）
const ME_BW=q=>Math.max(72,36+q*.45);                           // 箱の幅（数量に比例）
const ME_ROWH=92,ME_HEAD=48,ME_BH=64,ME_PW=750;           // 1 段の高さ、見出し、箱の高さ、梯子の幅
function me_rgba(c,a){const h=hex(c);return 'rgba('+h[0]+','+h[1]+','+h[2]+','+a+')'}
function me_rowY(py,p){const i=ME_PRICES.findIndex(v=>me_k(v)===me_k(p));return py+ME_HEAD+i*ME_ROWH+ME_ROWH/2}
function me_geo(SN,px,py,w){                                    // だれの箱が、どこにあるか（だれ＝参加者の文字で引く）
  const cx=px+w/2,G={};
  const lev=(arr,dir)=>{const by={};arr.slice().sort((a,b)=>a.seq-b.seq).forEach(o=>{const k=me_k(o.px);(by[k]=by[k]||[]).push(o)});
    for(const k in by){let cum=0;by[k].forEach(o=>{const bw=ME_BW(o.q);G[o.who]={x:dir>0?cx+70+cum:cx-70-cum-bw,y:me_rowY(py,k/100)-ME_BH/2,w:bw,h:ME_BH,q:o.q,no:o.no,side:o.side,px:o.px};cum+=bw+6})}};
  lev(SN.bids,-1);lev(SN.asks,1);return G}
// o：a、fill{だれ:約定した数量}、appear{だれ:0〜1}、hl[値段]、dim[値段]、to＋mk（別の板へ移る途中）、lift{だれ:高さ}、ghost（0〜1。全部を点線に）、spread
function me_book(px,py,w,SN,o){o=o||{};const a=o.a??1,cx=px+w/2,h=ME_HEAD+ME_PRICES.length*ME_ROWH+(o.spread===false?10:46);
  const G=me_geo(SN,px,py,w),G2=o.to?me_geo(o.to,px,py,w):null,mk=o.mk||0,fill=o.fill||{},ap=o.appear||{},gh=o.ghost||0;
  x.save();x.globalAlpha*=a;
  rr(px,py,w,h,14,{fill:'rgba(10,18,32,.93)',stroke:'rgba(147,160,181,.28)',lw:1.5});
  rr(cx-62,py+ME_HEAD-2,124,ME_PRICES.length*ME_ROWH+4,6,{fill:'rgba(147,160,181,.07)'});
  txt('買い（待ち行列）',cx-70-120,py+24,18,TEAL,{w:700});txt('値段',cx,py+24,18,DIM,{w:700});txt('売り（待ち行列）',cx+70+120,py+24,18,RED,{w:700});
  line(px+10,py+ME_HEAD-5,px+w-10,py+ME_HEAD-5,'rgba(147,160,181,.3)',1);
  const all=SN.bids.concat(SN.asks);
  ME_PRICES.forEach((p,i)=>{const y=py+ME_HEAD+i*ME_ROWH,dm=(o.dim||[]).some(v=>me_k(v)===me_k(p)),hl=(o.hl||[]).some(v=>me_k(v)===me_k(p)),
      empty=!all.some(q=>me_k(q.px)===me_k(p))&&!(o.to&&o.to.bids.concat(o.to.asks).some(q=>me_k(q.px)===me_k(p)));
    if(i>0)line(px+12,y,px+w-12,y,'rgba(147,160,181,.14)',1);
    if(hl)rr(px+8,y+2,w-16,ME_ROWH-4,8,{stroke:GOLD,lw:2.4,glow:GOLD,blur:10});
    K.mtxt(me_p(p),cx,y+ME_ROWH/2+1,26,dm?DIM:INK,{w:700,a:dm?.7:1});
    if(empty)txt('注文なし',cx+84,y+ME_ROWH/2,16,DIM,{al:'left',a:.8})});
  const pos={};
  all.forEach(m=>{const g=G[m.who];if(!g)return;let bx=g.x,by=g.y,bw=g.w,q=m.q,no=m.no;
    if(G2&&G2[m.who]&&mk>0){const g2=G2[m.who],e=mk;bx=g.x+(g2.x-g.x)*e;by=g.y+(g2.y-g.y)*e;bw=g.w+(g2.w-g.w)*e;q=m.q+(g2.q-m.q)*e;if(e>=.5)no=g2.no;by-=(o.lift&&o.lift[m.who]||0)*Math.sin(Math.PI*e)}
    const k=ap[m.who]==null?1:ap[m.who];if(k<=0)return;
    const dir=m.side==='B'?-1:1,ox=(1-out(k))*dir*80,col=m.side==='B'?TEAL:RED,dm=(o.dim||[]).some(v=>me_k(v)===me_k(m.px));
    const f=fill[m.who]||0,q0=m.q,fr=clamp(f/q0),cw=bw*fr,rw=bw-cw;
    x.save();x.globalAlpha*=k*(dm?.45:1)*(1-.55*gh);
    const X0=bx+ox;pos[m.who]={x:X0,y:by,w:bw,h:ME_BH};
    // 残りの部分（遠い側）と、約定した部分（先頭側＝中心に近い側）
    const rx=dir<0?X0:X0+cw,cxp=dir<0?X0+rw:X0;
    if(rw>.5)rr(rx,by,rw,ME_BH,7,{fill:me_rgba(col,.28),stroke:col,lw:2,dash:gh>0?[5,4]:null});
    if(cw>.5)rr(cxp,by,cw,ME_BH,7,{fill:me_rgba(GOLD2,.88),stroke:GOLD,lw:2,glow:GOLD2,blur:12});
    const onRem=rw>=54,lx=onRem?rx+rw/2:(cw>.5?cxp+cw/2:X0+bw/2);
    txt('#'+Math.round(no)+' '+m.who,lx,by+19,18,onRem||cw<=.5?INK:'#0A1220',{w:800,glow:onRem||cw<=.5?'rgba(8,16,30,.9)':null,blur:4});
    const qq=Math.round(q-f);
    if(f<=0)K.mtxt(String(Math.round(q)),X0+bw/2,by+45,23,INK,{w:700});
    else{if(rw>=38)K.mtxt(String(qq),rx+rw/2,by+45,22,INK,{w:700});
      if(cw>=40)K.mtxt(fr>=.999?'約定':'−'+Math.round(f),cxp+cw/2,by+45,fr>=.999?17:19,'#0A1220',{w:800})}
    x.restore()});
  if(o.spread!==false){const bb=SN.bids.length?Math.max(...SN.bids.map(q=>me_k(q.px)))/100:null,ba=SN.asks.length?Math.min(...SN.asks.map(q=>me_k(q.px)))/100:null;
    const s=(bb!=null&&ba!=null)?me_p(ba-bb):'—';
    txt('最良の買い '+(bb==null?'—':me_p(bb))+'　　最良の売り '+(ba==null?'—':me_p(ba))+'　　スプレッド '+s,cx,py+h-23,18,GOLD,{w:700})}
  x.restore();return {G,pos,cx,h,rowY:p=>me_rowY(py,p)}}

// 受け付けた注文の札（流れる絵に使う）。(px,py) は中心
function me_chip(px,py,m,o){o=o||{};const a=o.a??1,col=m.side==='B'?TEAL:RED,w=156,h=62,sc=o.sc||1;
  x.save();x.globalAlpha*=a;x.translate(px,py);x.scale(sc,sc);
  rr(-w/2,-h/2,w,h,10,{fill:'rgba(8,16,30,.95)',stroke:col,lw:2.4,glow:o.glow?col:null,blur:12});
  txt(me_who(m.who),-w/2+12,-h/2+16,16,DIM,{al:'left',w:700});
  txt((m.side==='B'?'買い ':'売り ')+m.q+' 枚',0,4,18,INK,{w:800});
  K.mtxt('@'+me_p(m.px),0,h/2-12,15,mix(col,INK,.5),{w:700});
  if(o.no!=null){circ(w/2-6,-h/2+4,17,GOLD,{glow:GOLD,blur:10});txt('#'+o.no,w/2-6,-h/2+5,16,'#08101e',{w:900})}
  x.restore()}
// 約定の表示（1 件）
function me_print(px,py,q,col,a){const w=250,h=44;x.save();x.globalAlpha*=(a??1);rr(px,py,w,h,10,{fill:me_rgba(col||GOLD,.14),stroke:col||GOLD,lw:2});
  txt('約定',px+34,py+h/2,16,col||GOLD,{w:800});K.mtxt(q+' 枚',px+120,py+h/2+1,19,INK,{w:700});K.mtxt('@139.99',px+w-14,py+h/2+1,16,DIM,{al:'right'});x.restore()}

// ============================================================ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('grid',t);
  const ap={};ME_ORDERS.slice(0,5).forEach((m,i)=>ap[m.who]=out(seg(u,.8+i*.45,1.5+i*.45)));
  me_book(265,262,ME_PW,ME_B5,{a:seg(u,.3,.9),appear:ap,spread:false});
  title('マッチングエンジン','板の持ち方と、処理の順序',seg(u,.4,1.4),{y:150,size:62,k:'金利デリバティブ'})},'cool');
cap(.6,5.6,'注文は、どんな順番で、だれと約定するのか。');ev(.5,'ping');ev(1.2,'tick');ev(2.4,'tick');

// ============================================================ 2. つかみ
scene(12,'どちらが先に約定するか',TAG,(u,d,t)=>{K.bg('grid',t);
  K.qa(u,['同じ価格の買いが、2 つ。','先に約定するのは、どちら？'],{sub:'先後が決まらないと、「早い者勝ち」は成り立たない'});
  const a1=seg(u,4,4.8),a2=seg(u,4.6,5.4),qa=seg(u,5.4,6);
  me_chip(430,590,{who:'A',side:'B',px:139.99,q:100},{a:a1});me_chip(850,590,{who:'B',side:'B',px:139.99,q:300},{a:a2});
  txt('？',640,590,48,GOLD,{w:900,a:qa*(.6+.4*Math.sin(u*4))});
  const n1=seg(u,8,8.7),n2=seg(u,8.8,9.5);
  K.badge('#1',430-78,556,GREEN,{r:19,fill:true,a:n1});K.badge('#2',850-78,556,GREEN,{r:19,fill:true,a:n2});
  pill('受付の順に、1 列にそろえる',640,656,GREEN,{size:20,a:seg(u,9.6,10.4),glow:GREEN});
  me_note(seg(u,3.6,4.2))},'cool');
cap(.5,5.2,'同じ価格の買いが 2 つ。先に約定するのは、どちら？');
cap(5.4,9.2,'先後が決まらないと、早い者勝ちは成り立たない。');

cap(9.4,12,'そこで、1 列にそろえます。');ev(.5,'ping');ev(4.2,'tick');ev(8,'tick');ev(9.8,'ok');

// ============================================================ 3. 例の前提：6 件の注文が、1 列になって届く
scene(14,'最後まで追う、1 つの板と 6 件の注文',TAG,(u,d,t)=>{K.bg('paper',t);
  pill('説明用の例：架空の板と、架空の 6 件の注文',640,50,TEAL,{size:20,a:seg(u,.2,.8)});
  const GX=290,EY=370,T0=1.2,DT=1.35,TR=1.9;
  txt('参加者のシステム',100,108,17,DIM,{w:700,a:seg(u,.3,.9)});
  line(GX,130,GX,610,GOLD,3,{a:seg(u,.5,1.1),glow:GOLD});
  txt('受付',GX,112,18,GOLD,{w:800,a:seg(u,.5,1.1)});
  K.link([[GX+14,EY],[512,EY]],GOLD,{k:ease(seg(u,.8,1.6)),arrow:1,dots:3,t,lw:3});
  let hit=0,pass=0;
  ME_ORDERS.forEach((m,i)=>{const y0=190+i*72,ts=T0+i*DT,p=seg(u,ts,ts+TR),ta=ts+TR;
    pill(me_who(m.who),100,y0,m.side==='B'?TEAL:RED,{size:17,a:seg(u,.5,1)*(1-.4*seg(u,ts,ts+.3))});
    if(p>0&&p<1){const q=along([[165,y0],[GX,EY],[425,EY]],ease(p));
      const fa=Math.min(seg(p,0,.08),1-seg(p,.9,1));
      me_chip(q[0],q[1],m,{a:fa,no:p>.5?m.id:null,glow:1})}
    const pg=seg(u,ts+TR*.5,ts+TR*.5+.3);pass+=pg;
    if(u>ta&&u<ta+.7)hit=Math.max(hit,seg(u,ta,ta+.6))});
    K.node(620,EY,190,86,'マッチング',{icon:'gear',col:TEAL,sub:'エンジン',hit:hit,a:seg(u,.6,1.2)});
  K.table(742,106,{cols:[{label:['通し','番号'],w:84,al:'c'},{label:'参加者',w:100,al:'c'},{label:'売買',w:90,al:'c'},{label:'価格',w:120,al:'r',mono:true},{label:'数量',w:100,al:'r'}],
    rows:ME_ORDERS.map(m=>['#'+m.id,me_who(m.who),{s:m.side==='B'?'買い':'売り',col:m.side==='B'?TEAL:RED},me_p(m.px),m.q+' 枚']),
    k:pass,rowH:52,hdrH:58,size:19,hsize:16,col:TEAL,a:seg(u,.8,1.4),hl:u>12.4?[[0,-1,GOLD]]:[]});
  pill('受け付けた順に、通し番号がつく',470,470,GREEN,{size:19,a:seg(u,10.4,11.2)});
  pill('1 件ずつ、この順で処理する',470,525,GOLD,{size:19,a:seg(u,11.6,12.4)});
  me_note()},'cool');
cap(.5,5,'架空の板に、6 件の注文が順に届きます。');
cap(5.4,10,'参加者ごとに送っても、受け付けた順の 1 列になります。');
cap(10.4,13.8,'この順に、エンジンが 1 件ずつ処理します。');ev(.6,'ping');ev(2.2,'tick');ev(8.95,'tick');ev(11,'ok');

// ============================================================ 4. 板の持ち方：価格の段 × 待ち行列
scene(15,'板 ＝ 価格の段と、待ち行列',TAG,(u,d,t)=>{K.bg('grid',t);
  const ap={};ME_ORDERS.slice(0,5).forEach((m,i)=>ap[m.who]=out(seg(u,1+i*.85,1.7+i*.85)));
  const B=me_book(40,86,ME_PW,ME_B5,{appear:ap,hl:u>8.4?[139.99]:[]});
  const pa=seg(u,5.6,6.4);
  if(pa>0){rr(B.cx-66,86+ME_HEAD-3,132,ME_PRICES.length*ME_ROWH+6,8,{stroke:GOLD,lw:2.5,glow:GOLD,blur:10,a:pa})}
  const R=[['価格ごとの「段」','高い値段が上。買いは左、売りは右',6.2,TEAL],['段の中は、待ち行列','受付の早い順。先頭が中心に近い側',8.2,GOLD],['先頭から、先に約定する','同じ値段なら、早い注文が先',10.2,GREEN]];
  R.forEach((r,i)=>{const a=seg(u,r[2],r[2]+.7),yy=150+i*132;rr(830,yy-46,410,100,14,{fill:'rgba(8,16,30,.94)',stroke:r[3],lw:2.4,a});K.badge(i+1,868,yy+4,r[3],{r:20,fill:true,a});
    txt(r[0],900,yy-12,23,INK,{al:'left',w:800,a});txt(r[1],900,yy+26,16,DIM,{al:'left',a})});
  if(u>8.4){const g=B.G['A'],aa=seg(u,8.4,9);pill('先頭',g.x+g.w/2,g.y-14,GOLD,{size:16,a:aa})}
  pill('段 ＝ 値段ごと',B.cx,86+B.h+34,GOLD,{size:19,a:pa});
  txt('「段と待ち行列」は、板を理解するための見方。',415,640,19,INK,{w:700,a:seg(u,12,12.8)});
  txt('取引所の内部のデータ構造を示す図ではない。',415,672,19,INK,{w:700,a:seg(u,12.4,13.2)});
  me_note()},'cool');
cap(.5,6,'板は、値段ごとの「段」に、注文が並んだものと見られます。');
cap(6.4,11,'段の中は、受付の順の待ち行列。先頭が先に約定します。');
cap(11.6,14.8,'内部の作りの図ではなく、見方です。');ev(1.2,'tick');ev(2.9,'tick');ev(4.6,'tick');ev(8.6,'ok');

// ============================================================ 5. 価格優先：C が来る → 高い買いの段が先
scene(14,'価格が先',TAG,(u,d,t)=>{K.bg('grid',t);
  const dm=u>5.2?[139.98]:[];
  const B=me_book(40,86,ME_PW,ME_B5,{hl:u>3.4?[139.99]:[],dim:dm,spread:false});
  const yR=B.rowY(139.99),yT=B.rowY(140.01);
  const ca=seg(u,.6,1.4);
  me_chip(1030,180,ME_C,{a:ca,no:6,glow:1});
  K.link([[1030,216],[1030,yR],[800,yR]],RED,{k:ease(seg(u,1.6,3)),arrow:1,dots:3,t});
  const sc=ease(seg(u,2.6,3.6));const sy=yT+(yR-yT)*sc;
  if(u>2.6&&u<4.4)rr(48,sy-ME_ROWH/2+3,ME_PW-16,ME_ROWH-6,8,{stroke:GOLD,lw:2,a:seg(u,2.6,2.9)*(1-seg(u,3.8,4.4)),dash:[8,6]});
  pill('いちばん高い買いの段から',1030,yR-56,GOLD,{size:18,a:seg(u,3.2,3.9)});
  const da=seg(u,5.2,6),ya=seg(u,6.4,7.2);
  rr(820,380,420,92,14,{fill:'rgba(8,16,30,.94)',stroke:DIM,lw:2.2,a:da});
  txt('D（#1）　139.98',846,408,23,DIM,{al:'left',w:800,a:da});txt('受付はいちばん早い。でも安い段',846,444,17,DIM,{al:'left',a:da});K.cross(1200,426,32,RED,da);
  rr(820,490,420,92,14,{fill:'rgba(8,16,30,.94)',stroke:GOLD,lw:2.6,glow:GOLD,blur:10,a:ya});
  txt('A（#2）　139.99',846,518,23,INK,{al:'left',w:800,a:ya});txt('受付は 2 番目。でも高い段',846,554,17,GOLD2,{al:'left',a:ya});check(1200,536,28,GREEN,ya);
  pill('価格が先。時間は、その次',415,614,TEAL,{size:22,a:seg(u,8.4,9.2),glow:TEAL});
  txt('買いなら高い値段、売りなら安い値段が先',415,664,18,INK,{a:seg(u,10.4,11.2)});
  me_note()},'cool');
cap(.5,4.6,'売りの注文が届いた。250 枚、139.99。');
cap(5,9.6,'早い D でも、安い段は 139.99 のあと。');
cap(10,13.6,'価格が先。受付の早さは、同じ値段の中で効きます。');ev(.7,'whoosh');ev(3.2,'tick');ev(6.4,'ok');ev(8.6,'tick');

// ============================================================ 6. 時間優先の配分：A に 100、B に 150
scene(16,'同じ値段では、先頭から配る',TAG,(u,d,t)=>{K.bg('grid',t);
  const SN=me_clone(ME_B5);SN.asks.push({no:6,who:'C',side:'S',px:139.99,q:ME_C.q,seq:99});
  const eaten=ME_C.q*ease(seg(u,2.2,9)),fA=Math.min(ME_FA,eaten),fB=clamp(eaten-ME_FA,0,ME_QA[1].q);
  me_book(40,86,ME_PW,SN,{fill:{A:fA,B:fB,C:eaten},hl:[139.99],spread:false});
  const B=me_geo(SN,40,86,ME_PW);
  const burstA=seg(eaten,ME_FA-.01,ME_FA+14),burstB=seg(u,9,9.8);
  if(eaten>0)me_print(40,572,Math.round(Math.min(eaten,ME_FA)),GOLD,seg(u,2.6,3.2));
  if(eaten>ME_FA)me_print(310,572,Math.round(eaten-ME_FA),GOLD,seg(eaten,ME_FA,ME_FA+6));
  const rows=[['売りの注文 #6',ME_C.q+' 枚',TEAL],['先頭の A（#2）に',ME_FA+' 枚',GOLD],['残り '+ME_C.q+' − '+ME_FA,(ME_C.q-ME_FA)+' 枚',TEAL],['次の B（#4）に',ME_FB+' 枚',GOLD]];
  rows.forEach((r,i)=>{const a=i===0?seg(u,1.4,2):(i===1?seg(eaten,ME_FA-4,ME_FA):i===2?seg(eaten,ME_FA+2,ME_FA+10):seg(u,8.6,9.2));
    if(a<=0)return;const yy=108+i*88;rr(820,yy-34,420,72,12,{fill:'rgba(8,16,30,.94)',stroke:r[2],lw:2.2,a});txt(r[0],844,yy,21,INK,{al:'left',w:700,a});K.mtxt(r[1],1216,yy+1,30,r[2]===GOLD?GOLD2:INK,{al:'right',w:800,a})});
  const ca=seg(u,10,10.8);
  K.mtxt(ME_FA+' ＋ '+ME_FB+' ＝ '+ME_FT,1030,500,30,GOLD2,{a:ca});txt('約定の合計（売りの 250 枚と同じ）',1030,540,18,DIM,{a:ca});
  pill('B の残り '+ME_BREST+' 枚は、先頭のまま板に残る',1030,610,GREEN,{size:18,a:seg(u,11.2,12)});
  const gA=B['A'],gB=B['B'];
  K.burst(gA.x+gA.w/2,gA.y+32,burstA,GOLD,{r0:34,r:36});K.burst(gB.x+gB.w/2,gB.y+32,burstB,GOLD,{r0:60,r:46});
  me_note()},'tense');
cap(.5,5,'売り 250 枚は、列の先頭から配られます。');
cap(5.4,9.6,'A に 100 枚。残りの 150 枚が、次の B へ。');
cap(10,15.4,'B は 300 枚のうち 150 枚。残りは、板に残ります。');ev(2.4,'whoosh');ev(4.6,'ok');ev(9,'big');ev(11.4,'tick');

// ============================================================ 7. つまみ：売りの数量を動かす
scene(15,'売りの数量を動かす',TAG,(u,d,t)=>{K.bg('grid',t);
  const q=Math.round(ME_C.q+(400-ME_C.q)*ease(seg(u,1.4,3.6))+(500-400)*ease(seg(u,4.4,6))-(500-150)*ease(seg(u,7,9.6))+(ME_C.q-150)*ease(seg(u,10.4,12)));
  const T=me_clone(ME_B5),res=me_add(T,Object.assign({},ME_C,{q}));
  const fm={};res.fills.forEach(f=>fm[f.who]=f.q);
  const SN=me_clone(ME_B5);if(res.rest>0)SN.asks.push({no:6,who:'C',side:'S',px:139.99,q:res.rest,seq:99});
  me_book(40,86,ME_PW,SN,{fill:fm,hl:[139.99],dim:[139.98],spread:false});
  const tot=res.fills.reduce((s,f)=>s+f.q,0),left=me_sum(me_lvl(T.bids,139.99));
  const sa=seg(u,.4,1);
  K.slider(850,130,360,q/600,'つまみ：売りの数量（C）',{val:q+' 枚',col:RED,a:sa});
  K.num(940,270,tot,{fmt:v=>String(Math.round(v)),unit:'枚',label:'約定する数量',col:GOLD,size:54,a:sa});
  K.num(1140,270,res.rest,{fmt:v=>String(Math.round(v)),unit:'枚',label:'板に載る残り',col:RED,size:54,a:sa});
  K.num(1030,390,left,{fmt:v=>String(Math.round(v)),unit:'枚',label:'139.99 の買いの残り',col:TEAL,size:44,a:sa});
  if(res.rest>0){pill('残りは、売りの段として板に載る',1030,470,RED,{size:18,a:seg(u,4.8,5.4)});
    pill('スプレッド '+me_p(139.99-139.98),1030,520,GOLD,{size:18,a:seg(u,5,5.6)})}
  else{pill('139.99 の買いが、受付の順に減る',1030,470,TEAL,{size:18,a:seg(u,1.8,2.4)})}
  pill('139.98 の D には、届かない',415,590,DIM,{size:19,a:seg(u,7,7.8)});
  txt('売りの指値が 139.99 だから',415,634,17,DIM,{a:seg(u,7.4,8.2)});
  txt('残りが板に載るのは、通常の指値の場合。条件によっては失効する',415,668,15,DIM,{a:seg(u,12.4,13.2)});
  me_note()},'cool');
cap(.5,4.6,'売りの数量を増やすと、配られる先が増えます。');
cap(5,9,'400 枚で空に。超えた分は、売りの段に載る。');
cap(9.4,12.4,'減らすと、後ろの B の分から減ります。');
cap(12.8,14.8,'250 枚に戻します。');ev(2,'tick');ev(5.4,'ok');ev(8,'tick');ev(12.6,'tick');

// ============================================================ 8. 訂正：数量を増やすと、順番を失う（もしも）
scene(16,'訂正で、順番を失う',TAG,(u,d,t)=>{K.bg('grid',t);
  const st1=u<3.2;
  const SN=st1?ME_B5:ME_BVG,TO=st1?ME_BVG:ME_BV,mk=st1?ease(seg(u,1.8,3)):ease(seg(u,3.6,5.4));
  const showC=u>6.6;let fm={};
  if(showC){const base=me_clone(ME_BV);base.asks.push({no:7,who:'C',side:'S',px:139.99,q:ME_C.q,seq:99});
    const eatenV=ME_C.q*ease(seg(u,7.4,12));let rem=eatenV;me_lvl(ME_BV.bids,139.99).forEach(o=>{const f=Math.min(o.q,Math.max(0,rem));fm[o.who]=f;rem-=f});fm['C']=eatenV;
    me_book(40,86,ME_PW,base,{fill:fm,hl:[139.99],spread:false})}
  else me_book(40,86,ME_PW,SN,{to:TO,mk,hl:[139.99],lift:{A:56},spread:false});
  const l1=seg(u,.6,1.4);
  rr(820,96,420,88,14,{fill:'rgba(8,16,30,.94)',stroke:BLUE,lw:2.2,a:l1,dash:[7,5]});
  txt('もしも、の話',846,122,18,BLUE,{al:'left',w:800,a:l1});txt('C が来る前に、A が数量を訂正すると',846,156,20,INK,{al:'left',w:700,a:l1});
  pill('A：100 → '+ME_AMEND_Q+' 枚に増やす',1030,226,GOLD,{size:20,a:seg(u,1.8,2.6)});
  pill('受付は #2 → #6。いちばん後ろへ',1030,282,RED,{size:19,a:seg(u,4.6,5.2)});
  K.stamp('優先を失う',415,580,RED,seg(u,5.2,6),{size:36,fade:seg(u,6.4,7)});
  const r1=seg(u,11.2,12),r2=seg(u,12,12.8);
  rr(820,340,420,84,12,{fill:'rgba(8,16,30,.94)',stroke:TEAL,lw:2.2,a:r1});txt('もとの順（A → B）',844,366,18,TEAL,{al:'left',w:700,a:r1});K.mtxt(ME_F6.map(f=>f.who+' '+f.q).join('　'),844,400,26,INK,{al:'left',w:800,a:r1});
  rr(820,438,420,84,12,{fill:'rgba(8,16,30,.94)',stroke:RED,lw:2.2,a:r2});txt('訂正のあと（B → A）',844,464,18,RED,{al:'left',w:700,a:r2});K.mtxt(ME_FV.map(f=>f.who+' '+f.q).join('　')+'　A 0',844,498,26,INK,{al:'left',w:800,a:r2});
  txt('優先を失う変更：数量の増加・価格の変更・口座番号の変更',1030,566,16,GOLD,{a:seg(u,13.2,14)});
  txt('（ある取引所の資料の例。商品ごとの規則で確かめる）',1030,594,15,DIM,{a:seg(u,13.4,14.2)});
  pill('数量が合わない → 受付の順と、優先を失う変更を見る',640,654,GREEN,{size:19,a:seg(u,15,15.8)});
  me_note()},'tense');
cap(.5,5,'もし A が、数量を増やす訂正をしたら。');
cap(5.4,9.6,'順番は、いちばん後ろへ。配り先が変わります。');
cap(10,15.8,'B に 250 枚、A には 0 枚。順番が、結果を決めます。');ev(2.4,'tick');ev(4.4,'whoosh');ev(5.3,'no');ev(11.6,'ok');

// ============================================================ 9. プロラタとの見くらべ
scene(15,'別の配り方：プロラタ',TAG,(u,d,t)=>{K.bg('paper',t);
  const L=ME_QA,TOT=ME_C.q,BX=60,sc=1.75;
  txt('売りの注文 #6（'+TOT+' 枚）を、139.99 の 2 つの買いに配る',BX,92,21,INK,{al:'left',w:800,a:seg(u,.3,.9)});
  // 待ち行列（もとの列）
  const qa=seg(u,.6,1.4);txt('139.99 の待ち行列',BX,134,17,DIM,{al:'left',w:700,a:qa});
  let cx0=BX;L.forEach((o,i)=>{const w=o.q*sc;rr(cx0,148,w,52,8,{fill:me_rgba(TEAL,.25),stroke:TEAL,lw:2.2,a:qa});txt('#'+o.no+' '+o.who+'　'+o.q,cx0+w/2,175,19,INK,{w:800,a:qa});cx0+=w});
  const bar=(y,parts,a,cols)=>{let c0=BX;parts.forEach((p,i)=>{const w=p*sc;rr(c0,y,w,60,8,{fill:me_rgba(cols[i],.3),stroke:cols[i],lw:2.4,a});c0+=w})};
  // FIFO
  const fa=seg(u,2,2.8);txt('先入れ先出し（FIFO）：先頭から',BX,250,21,TEAL,{al:'left',w:800,a:fa});
  const fk=ease(seg(u,2.4,4.2)),fp=[ME_FA*fk,ME_FB*fk];bar(268,fp,fa,[TEAL,BLUE]);
  if(fk>.7){K.mtxt('A '+ME_FA,BX+fp[0]*sc/2,298,24,INK,{w:800,a:fa});K.mtxt('B '+ME_FB,BX+fp[0]*sc+fp[1]*sc/2,298,24,INK,{w:800,a:fa})}
  // プロラタ
  const pa=seg(u,5,5.8);txt('プロラタ：数量の割合で',BX,382,21,GOLD,{al:'left',w:800,a:pa});
  const pk=ease(seg(u,5.4,7.2)),rk=ease(seg(u,11,12.2));
  const pp=[(ME_PR.raw[0]+(ME_PR.fin[0]-ME_PR.raw[0])*rk)*pk,(ME_PR.raw[1]+(ME_PR.fin[1]-ME_PR.raw[1])*rk)*pk];
  bar(400,pp,pa,[GOLD,GREEN]);
  if(pk>.7){const sh=rk>.5;K.mtxt('A '+(sh?ME_PR.fin[0]:ME_PR.raw[0]),BX+pp[0]*sc/2,430,24,INK,{w:800,a:pa});K.mtxt('B '+(sh?ME_PR.fin[1]:ME_PR.raw[1]),BX+pp[0]*sc+pp[1]*sc/2,430,24,INK,{w:800,a:pa})}
  // 式
  const e1=seg(u,7.2,8),e2=seg(u,7.8,8.6);
  txt('配分 ＝ 入ってきた数量 × その注文の数量 ÷ 段の合計',BX,498,18,DIM,{al:'left',a:e1});
  K.mtxt(TOT+' × '+L[0].q+' ÷ '+ME_PR.T+' ＝ '+ME_PR.raw[0].toFixed(1),BX,540,24,INK,{al:'left',a:e1});
  K.mtxt(TOT+' × '+L[1].q+' ÷ '+ME_PR.T+' ＝ '+ME_PR.raw[1].toFixed(1),BX,582,24,INK,{al:'left',a:e2});
  // 端数
  const g1=seg(u,8.8,9.6),g2=seg(u,10.2,11);
  rr(800,130,440,270,14,{fill:'rgba(8,16,30,.94)',stroke:GOLD,lw:2.4,a:g1});
  txt('端数が出る',826,166,24,GOLD,{al:'left',w:800,a:g1});
  K.mtxt('切り捨て　'+ME_PR.fl[0]+' ＋ '+ME_PR.fl[1]+' ＝ '+(ME_PR.fl[0]+ME_PR.fl[1]),826,214,22,INK,{al:'left',a:g1});
  K.mtxt('余り　'+TOT+' − '+(ME_PR.fl[0]+ME_PR.fl[1])+' ＝ '+ME_PR.rem+' 枚',826,256,22,INK,{al:'left',a:g1});
  txt('余りは、受付の早い順に 1 枚ずつ',826,302,19,DIM,{al:'left',a:g2});
  K.mtxt('A '+ME_PR.fin[0]+'　B '+ME_PR.fin[1],826,358,34,GOLD2,{al:'left',w:800,a:g2});
  pill('価格の優先は、どちらの方式でも先',1020,458,TEAL,{size:19,a:seg(u,12.2,13)});
  pill('商品ごとの規則で、方式を確かめる',1020,510,GOLD,{size:19,a:seg(u,13,13.8)});
  txt('端数の扱いは取引所ごと。これは簡略の置き方',1020,574,16,DIM,{a:seg(u,13.4,14.2)});
  txt('プロラタのあとに FIFO などが続く方式もある',1020,602,16,DIM,{a:seg(u,13.8,14.6)});
  me_note()},'cool');
cap(.5,4.4,'配り方は、FIFO だけではありません。');
cap(4.8,8.6,'プロラタは数量の割合で配る。この例は端数が出る。');
cap(9,12.4,'切り捨てて、余りは早い順に 1 枚ずつ。');
cap(12.6,15,'方式は、商品の規則で確認。');ev(2.6,'tick');ev(5.6,'tick');ev(8.8,'tick');ev(11.4,'ok');

// ============================================================ 10. 約定の通知と、相場配信
scene(14,'結果は、2 つの方向へ流れる',TAG,(u,d,t)=>{K.bg('grid',t);
  const EX=280,EY=340,kz=ease(seg(u,.2,1))-ease(seg(u,2.2,3.2));
  K.camTo(kz,[640,360,1],[EX+110,EY,1.5],()=>{
    K.node(EX,EY,250,90,'マッチング',{icon:'gear',col:TEAL,sub:'エンジン',hit:u>1.4&&u<2.2?seg(u,1.4,2.1):0});
    pill('ここで、約定が決まる',EX,EY-84,GOLD,{size:18,a:seg(u,.6,1.2)*(1-seg(u,2.2,2.8))});
    const P=[['A',ME_FA],['B',ME_FB],['C',ME_FT]];
    P.forEach((p,i)=>{const y=150+i*110,k=ease(seg(u,3.2+i*1.1,4.2+i*1.1)),na=seg(u,3,3.6),col=p[0]==='C'?RED:TEAL;
      K.node(700,y,160,70,me_who(p[0]),{icon:'office',col,a:na});
      K.link([[EX+125,EY-20+i*20],[500,EY-20+i*20],[500,y],[620,y]],col,{k,arrow:1,dots:3,t});
      const ta=seg(u,3.8+i*1.1,4.4+i*1.1);
      K.mtxt(p[0]==='B'?'約定 '+p[1]+' 枚（残り '+ME_BREST+'）':'約定 '+p[1]+' 枚',790,y,18,INK,{al:'left',a:ta});K.mtxt('@139.99',790,y+26,15,DIM,{al:'left',a:ta})});
    const fk=ease(seg(u,7,8));
    K.node(700,500,200,70,'相場配信',{icon:'cloud',col:GOLD,a:seg(u,6.6,7.2)});
    K.link([[EX,EY+45],[EX,500],[590,500]],GOLD,{k:fk,arrow:1,dots:3,t});
    const fa=seg(u,8,8.8);
    K.mtxt('139.99 の買い　'+ME_LV0+' → '+ME_LV1+' 枚',820,490,19,INK,{al:'left',a:fa});K.mtxt('約定 '+ME_FT+' 枚',820,526,19,GOLD2,{al:'left',a:fa})});
  // 清算機関（固定で出す）
  const ca=seg(u,10,10.8);
  K.zone(1040,150,200,250,'清算機関',BLUE,{a:ca,fill:'rgba(127,168,245,.06)'});
  txt('約定が成立した',1140,236,16,INK,{a:ca});txt('時点で、債務を',1140,262,16,INK,{a:ca});txt('引き受ける',1140,288,16,INK,{a:ca});
  txt('取引所から渡る',1140,336,15,DIM,{a:seg(u,11,11.6)});txt('経路は、書かれていない',1140,360,15,DIM,{a:seg(u,11,11.6)});
  pill('通知は、約定した本人へ。配信は、板と約定を利用者へ',520,640,TEAL,{size:18,a:seg(u,12,12.8)});
  me_note()},'cool');
cap(.5,3.4,'約定が決まると、結果が流れます。');
cap(3.6,7.2,'1 つは、約定した当事者への通知です。');
cap(7.4,10.2,'次に相場配信。買いは 150 枚に。');
cap(10.4,14,'清算機関は、成立時に債務を引き受けます。');ev(1.6,'tick');ev(3.4,'tick');ev(5.6,'tick');ev(7.4,'ok');

// ============================================================ 11. 実務の目：決定性（同じ入力 → 同じ結果）
scene(16,'同じ順の入力なら、同じ結果',TAG,(u,d,t)=>{K.bg('desk',t,{ground:false});
  const cols=[{x:40,h:'1 回目',R:ME_R6,L:ME_ORDERS,c:TEAL,t0:1.2},{x:460,h:'同じ入力を、もう 1 回',R:ME_R6,L:ME_ORDERS,c:GREEN,t0:4.8},{x:880,h:'A と B の受付の順を、入れかえる',R:ME_RS,L:ME_ORDERS_S,c:RED,t0:8.6}];
  cols.forEach((C,ci)=>{const a=seg(u,C.t0-.6,C.t0+.2),W=360,fills=C.R.R[5].fills;
    rr(C.x,100,W,440,16,{fill:'rgba(8,16,30,.94)',stroke:C.c,lw:2.6,a,glow:ci===2?null:null});
    txt(C.h,C.x+W/2,130,ci===2?17:20,C.c,{w:800,a});
    txt('受付の順',C.x+16,172,15,DIM,{al:'left',a});
    C.L.forEach((m,i)=>{const bx=C.x+16+i*56,sw=ci===2&&(m.who==='A'||m.who==='B');rr(bx,184,50,44,8,{fill:me_rgba(m.side==='B'?TEAL:RED,.22),stroke:sw?GOLD:(m.side==='B'?TEAL:RED),lw:sw?3:1.8,a,glow:sw?GOLD:null,blur:8});txt(m.who,bx+25,198,17,INK,{w:800,a});K.mtxt('#'+m.id,bx+25,217,13,DIM,{a})});
    const ra=seg(u,C.t0+.8,C.t0+1.6);
    txt('約定',C.x+16,264,15,DIM,{al:'left',a:ra});
    fills.forEach((f,i)=>{const yy=292+i*40;K.mtxt(f.who+' 社に',C.x+16,yy,20,INK,{al:'left',a:ra});K.mtxt(f.q+' 枚',C.x+W-16,yy,22,GOLD2,{al:'right',w:800,a:ra})});
    {let b0=C.x+16;const sc=(W-32)/ME_C.q;fills.forEach((f,i)=>{const w=f.q*sc*ease(ra);const cc=f.who==='A'?TEAL:BLUE;rr(b0,352,w,24,5,{fill:me_rgba(cc,.45),stroke:cc,lw:1.6,a:ra});if(w>40)K.mtxt(f.who,b0+w/2,365,14,INK,{w:800,a:ra});b0+=w})}
    const rb=seg(u,C.t0+1.8,C.t0+2.6);
    txt('139.99 に残る買い',C.x+16,410,15,DIM,{al:'left',a:rb});
    K.mtxt(me_leftTxt(C.R.b),C.x+16,444,22,INK,{al:'left',a:rb});
    const rc=seg(u,C.t0+2.8,C.t0+3.5);
    if(ci===1){check(C.x+W-40,502,34,GREEN,rc);txt('1 回目と同じ',C.x+W/2-20,502,20,GREEN,{w:800,a:rc})}
    if(ci===2){K.cross(C.x+W-40,502,30,RED,rc);txt('結果がちがう',C.x+W/2-20,502,20,RED,{w:800,a:rc})}
    if(ci===0)txt('記録しておく',C.x+W/2,502,18,DIM,{a:rc})});
  pill('決定性 ＝ 同じ順の入力から、同じ板と同じ約定',640,590,GREEN,{size:21,a:seg(u,13,13.8),glow:GREEN});
  txt('障害の調査や検証に役立つ',640,636,18,INK,{a:seg(u,14,14.8)});
  me_note()},'cool');
cap(.5,4.6,'受付の順に、入力を記録します。');
cap(5,8.6,'同じ順で、もう一度流すと、同じ結果になります。');
cap(9,13.2,'A と B を入れかえると、配り先が変わります。');
cap(13.4,15.8,'これが、決定性です。');ev(1.4,'tick');ev(5,'tick');ev(8.8,'tick');ev(12.8,'no');

// ============================================================ 12. 落とし穴：受付の順 ≠ 送った順、決定性 ≠ 速さ
scene(16,'落とし穴：受付の順と、速さ',TAG,(u,d,t)=>{K.bg('desk',t,{ground:false});
  // 左：送った順と、受付の順
  txt('① 受付の順は、送った順とは限らない',60,100,22,GOLD,{al:'left',w:800,a:seg(u,.3,.9)});
  const gx=500,y1=250,y2=410,ta=seg(u,.6,1.2),cxA=210,cxB=gx-100;
  [['X 社',y1,'先に送った','遅い回線',1],['Y 社',y2,'あとで送った','速い回線',2]].forEach(r=>{
    txt(r[0],80,r[1]-14,20,INK,{w:800,a:ta});txt(r[2],80,r[1]+14,15,DIM,{a:ta});
    K.badge(String(r[4]),38,r[1]-14,GOLD,{r:15,a:ta});
    line(150,r[1],gx,r[1],r[4]===1?TEAL:BLUE,3,{a:ta,dash:r[4]===1?[10,8]:null,off:-u*40});
    txt(r[3],330,r[1]+44,16,DIM,{a:ta})});
  line(gx,170,gx,490,GOLD,4,{glow:GOLD,a:ta});txt('受付',gx,148,19,GOLD,{w:800,a:ta});
  const pX=ease(seg(u,2,6.6)),pY=ease(seg(u,3.2,4.8));
  me_chip(cxA+(cxB-cxA)*pX,y1,{who:'X',side:'B',px:139.99,q:100},{a:seg(u,2,2.6)*(1-seg(u,6.4,6.8))});
  me_chip(cxA+(cxB-cxA)*pY,y2,{who:'Y',side:'B',px:139.99,q:100},{a:seg(u,3.2,3.6)*(1-seg(u,4.8,5.2))});
  const ra=seg(u,5,5.8),rb=seg(u,6.8,7.6);
  txt('受付 #1',gx+80,y2-10,20,GREEN,{w:800,a:ra});txt('Y 社',gx+80,y2+20,17,INK,{a:ra});
  txt('受付 #2',gx+80,y1-10,20,GREEN,{w:800,a:rb});txt('X 社',gx+80,y1+20,17,INK,{a:rb});
  pill('回線や接続のちがいで、逆になることがある',320,560,RED,{size:18,a:seg(u,7.4,8.2)});
  txt('決まるのは、取引所が受け付けた順',320,610,18,INK,{a:seg(u,7.8,8.6)});
  // 右：決定性と速さ
  txt('② 決定性と、速さは別',700,100,22,GOLD,{al:'left',w:800,a:seg(u,8.2,8.8)});
  const cells=[['速い','順序が決まる','決定性あり',GREEN,0,0],['遅い','順序が決まる','決定性あり',TEAL,1,0],['速い','順序が不定','決定性なし',RED,0,1],['遅い','順序が不定','決定性なし',RED,1,1]];
  cells.forEach((c,i)=>{const a=seg(u,8.8+i*.5,9.4+i*.5),bx=730+c[4]*260,by=160+c[5]*130;
    rr(bx,by,240,110,14,{fill:'rgba(8,16,30,.94)',stroke:c[3],lw:2.4,a,glow:i===2?RED:null,blur:12});
    txt('処理は '+c[0],bx+120,by+28,19,INK,{w:700,a});txt(c[1],bx+120,by+60,17,DIM,{a});txt(c[2],bx+120,by+88,18,c[3],{w:800,a})});
  pill('速くても、順序が不定なら、決定性はない',900,470,RED,{size:18,a:seg(u,11.6,12.4)});
  txt('「板の持ち方」も、考え方。内部の作りの図ではない',900,522,16,DIM,{a:seg(u,13.2,14)});
  me_note()},'tense');
cap(.5,5.6,'先に送ったつもりでも、受付は逆になることがあります。');
cap(6,8.6,'決まるのは、受け付けた順です。');
cap(8.8,15.8,'決定性と速さは別。速くても順序が不定なら、決定性はありません。');ev(4,'tick');ev(5.2,'ok');ev(7,'tick');ev(13.2,'no');

// ============================================================ 13. 障害のあと
scene(14,'止まったあとは、どうなるか',TAG,(u,d,t)=>{K.bg('paper',t);
  txt('デリバティブ取引所の、再開の考え方',60,60,23,GOLD,{al:'left',w:800,a:seg(u,.3,.9)});
  K.steps(640,140,1120,[{label:['公正な価格形成に','十分注意する'],sub:'再開の判断'},{label:['再開の時間を','参加者へ周知'],sub:'周知'},{label:['注文受付と立会を','各 15 分以上'],sub:'最低限'}],seg(u,1,5)*3+.01,{t});
  txt('書かれていないこと：板の復元の方式など、再起動の技術的な手順',60,236,18,DIM,{al:'left',a:seg(u,5.6,6.4)});
  const ca=seg(u,6.6,7.4);
  txt('参考：現物株式の例（デリバティブではない）',60,290,21,BLUE,{al:'left',w:800,a:ca});
  const gh=ease(seg(u,8.4,9.6));
  const CH=[{who:'D',side:'B',px:139.98,q:500},{who:'B',side:'B',px:139.99,q:ME_BREST},{who:'E',side:'S',px:140.01,q:50},{who:'F',side:'S',px:140.01,q:100}];
  CH.forEach((m,i)=>{const cx0=170+i*250,cy=400;me_chip(cx0,cy,m,{a:ca*(1-.5*gh),sc:1.4});
    if(gh>0){rr(cx0-109,cy-43,218,86,12,{stroke:RED,lw:2.4,dash:[7,5],a:gh});circ(cx0+100,cy-40,17,RED,{a:gh,glow:RED});K.cross(cx0+100,cy-40,20,'#08101e',gh)}});
  txt('板に残っていた注文（説明用の例）',60,340,17,DIM,{al:'left',a:ca});
  txt('一部約定の残り',420,462,17,DIM,{a:ca});
  pill('受け付けた注文は取り消され、再発注が原則',330,528,RED,{size:19,a:seg(u,9.6,10.4)});
  pill('一部約定の残りも、取り消される',830,528,RED,{size:19,a:seg(u,10.6,11.4)});
  pill('デリバティブにそのまま当てはまるとは、書かれていない',640,590,GOLD,{size:18,a:seg(u,11.6,12.4)});
  txt('再発注が必要かは、取引所の案内で確かめる',640,640,19,INK,{a:seg(u,12.4,13.2)});
  me_note()},'tense');
cap(.5,5,'再開では、公正な価格形成に十分注意します。');
cap(5.4,9.6,'板の復元など、技術的な手順は書かれていません。');
cap(10,13.6,'現物株式の例を、そのまま当てはめてはいけません。');ev(1.6,'tick');ev(3,'tick');ev(4.4,'tick');ev(9.6,'no');

// ============================================================ 14. まとめ
scene(11,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});
  K.recap(u,['注文は、受付の順に 1 列で処理する','板は、価格の段と、受付順の待ち行列','価格が先、同じ値段では先頭から','順序が決まるから、同じ入力は同じ結果'],{col:TEAL,step:1.5})},'bright');
cap(.5,5.4,'受付の順に並べ、価格が先、同じ値段では先頭から。');
cap(5.8,10.6,'順序が決まるから、同じ入力は、同じ結果になります。');ev(.8,'tick');ev(2.3,'tick');ev(3.8,'tick');ev(5.3,'ok');

// ============================================================ 15. しめ
scene(14,'',TAG,(u,d,t)=>{endcard(u,t,'板は、順序で決まる。','しくみの説明であり、投資の助言ではありません');
  txt('数字はすべて架空の例です',640,440,20,DIM,{a:seg(u,2.4,3.2)})},'bright');
cap(.8,7,'何が先かが、1 つに決まっている。それが、公平と再現性の土台です。');ev(2,'big');ev(3,'ok');
