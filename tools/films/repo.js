// レポ取引 — 債券を担保に、お金を貸し借りする（金利と国債 第11章）
// 筋：架空の 1 件のレポ取引（担保の時価 102 億円・ヘアカット率 2％・7 日・年率 1％・実日数/365）を最後まで追う。
//   お金と債券の交換 → 戻りと利息 → 日数の実験 → ヘアカットの実験 → 値洗い → 現先と現担 → GC と SC → 市場の区分と指標金利 → 実務 → 落とし穴
const TAG=['REPO',GOLD];

// ---------------------------------------------------------------- 前提（画面の数字はすべてここから計算する）
const RP_MV=102,RP_H=2,RP_DAYS=7,RP_R=1;                              // 担保の時価（億円）、ヘアカット率（％）、期間（日）、年率（％）
const rp_yen=oku=>Math.round(oku*1e8);                                // 億円 → 円
const rp_cash=(mv,h)=>Math.round(rp_yen(mv)*(100-h)/100);            // 貸せる資金（円）＝ 時価 ×（1 − ヘアカット率）
const rp_int=(cy,r,dd)=>Math.floor(cy*r*dd/(365*100)+1e-9);          // 利息（円）＝ 資金 × 年率 × 実日数 ÷ 365（円未満切り捨て）
const rp_oku=y=>(y/1e8).toFixed(2);
const rp_com=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,',');
const rp_man=y=>(y/1e4).toFixed(1);
const RP_CASH=rp_cash(RP_MV,RP_H),RP_INT=rp_int(RP_CASH,RP_R,RP_DAYS),RP_HC=rp_yen(RP_MV)-RP_CASH; // 9,996,000,000 / 1,917,041 / 204,000,000
const RP_CASH_S=rp_oku(RP_CASH),RP_HC_S=rp_oku(RP_HC);
const rp_note=a=>txt('説明用の例（架空の数字）',1240,700,14,DIM,{al:'right',a:a==null?1:a});

// 2 者の絵：借り手（債券を持つ側）と貸し手（資金を出す側）
function rp_pair(a,o={}){const y=o.y||230,xa=o.xa||200,xb=o.xb||1080;
  K.node(xa,y,240,84,'借り手',{icon:'office',col:TEAL,sub:'債券を持つ側',a});
  K.node(xb,y,240,84,'貸し手',{icon:'safe',col:GOLD,sub:'資金を出す側',a});}

// ============================================================ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('grid',t);
  const a=seg(u,1.4,2.2);
  K.node(260,470,230,80,'借り手',{icon:'office',col:TEAL,sub:'債券を持つ側',a});
  K.node(1020,470,230,80,'貸し手',{icon:'safe',col:GOLD,sub:'資金を出す側',a});
  K.link([[1010,445],[280,445]],GOLD,{k:ease(seg(u,2,3.4)),arrow:1,dots:3,t});
  K.link([[280,495],[1010,495]],TEAL,{k:ease(seg(u,2.6,4)),arrow:1,dots:3,t});
  title('レポ取引','債券を担保に、お金を貸し借りする',seg(u,.4,1.4),{y:190,size:68,k:'金利と国債'})},'cool');
cap(.6,5.6,'債券を担保に、お金を貸し借りする。レポ取引です。');ev(.5,'ping');ev(2.2,'tick');ev(3,'whoosh');

// ============================================================ 2. つかみ
scene(12,'いくら借りられて、利息は',TAG,(u,d,t)=>{K.bg('grid',t);
  K.qa(u,['債券を担保に、お金を借りたら','いくら借りられ、利息はいくらか'],{sub:'1 件の取引を、最後まで追う'});
  const items=[['貸せる資金','担保の時価から決まる',GOLD],['ヘアカット','時価より小さくする割合',TEAL],['利息','日数と年率で決まる',GREEN]];
  items.forEach((it,i)=>{const a=seg(u,6.6+i*1.3,7.3+i*1.3),px=230+i*410;
    pill(it[0],px,570,it[2],{size:22,a});txt(it[1],px,616,18,INK,{a})})},'cool');
cap(.5,6.2,'債券を持っていて、短い間だけ、お金がいる。');
cap(6.6,11.6,'借りられる額と、利息は、どう決まるのか。');ev(.5,'ping');ev(6.8,'tick');ev(8.1,'tick');ev(9.4,'tick');

// ============================================================ 3. 例の前提
scene(14,'最後まで追う、1 件のレポ取引',TAG,(u,d,t)=>{K.bg('paper',t);
  pill('説明用の例：架空の 1 件の取引',640,66,GOLD,{size:20,a:seg(u,.2,.8)});
  rp_pair(seg(u,.8,1.6),{y:300,xa:170,xb:560});
  K.doc(365,170,{s:1.1,col:TEAL,label:'担保の債券',a:seg(u,1.6,2.4)});
  K.link([[290,262],[330,215]],TEAL,{k:seg(u,2.2,3),a:seg(u,2.2,3),dim:1});
  txt('国債など、担保にする債券',365,400,17,DIM,{a:seg(u,2.4,3)});
  K.table(720,120,{cols:[{label:'条件',w:230},{label:'この取引',w:290,al:'r'}],
    rows:[['担保の債券の時価',RP_MV+' 億円'],['ヘアカット率',RP_H+'％'],['期間（スタート → エンド）',RP_DAYS+' 日'],['年率',RP_R+'％'],['日数の数え方','実日数 ÷ 365']],
    k:seg(u,3.4,8)*5,rowH:52,size:19,col:GOLD,hdrH:44,a:seg(u,3.2,3.8)});
  pill('求めるもの：貸せる資金と、利息',640,620,TEAL,{size:21,a:seg(u,9.4,10.2)});
  rp_note(seg(u,.8,1.4))},'cool');
cap(.5,5.6,'1 件の取引を、最後まで追います。架空の数字です。');
cap(6,10,'担保の債券は、時価 102 億円。');
cap(10.4,13.6,'ヘアカット 2％、7 日、年 1％。');ev(.6,'ping');ev(4.2,'tick');ev(7,'tick');ev(9.6,'ok');

// ============================================================ 4. スタート日：お金と債券の交換
scene(14,'スタート：資金と債券を交換する',TAG,(u,d,t)=>{K.bg('grid',t);
  const kz=seg(u,9.2,10.6)-seg(u,12.6,13.6);
  const X0=200,W=880,sc=W/RP_MV,cw=RP_CASH/1e8*sc,by=520;
  K.camTo(kz,[640,360,1],[X0+W-60,by,2.6],()=>{
    rp_pair(seg(u,.2,.8));
    pill('スタート日',640,120,GOLD,{size:20,a:seg(u,.2,.8)});
    K.link([[950,200],[330,200]],GOLD,{k:ease(seg(u,1.2,2.8)),arrow:1,dots:4,t});
    K.link([[330,262],[950,262]],TEAL,{k:ease(seg(u,3.4,5)),arrow:1,dots:4,t});
    pill('資金  '+RP_CASH_S+' 億円',640,168,GOLD,{size:19,a:seg(u,2.6,3.2)});
    pill('債券  時価 '+RP_MV+' 億円',640,302,TEAL,{size:19,a:seg(u,4.8,5.4)});
    const bk=ease(seg(u,6,8));
    rr(X0,by-26,cw*bk,52,4,{fill:'rgba(217,184,74,.28)',stroke:GOLD,lw:2.5});
    rr(X0+cw,by-26,(W-cw)*bk,52,0,{fill:'rgba(122,148,201,.22)',stroke:INK,lw:2,a:bk});
    txt('貸せる資金  '+RP_CASH_S,X0+cw-14,by,19,GOLD,{w:800,al:'right',a:seg(u,7,8)});
    txt('担保の時価  '+RP_MV+' 億円',X0,by+50,17,INK,{al:'left',a:seg(u,7,8)});
    txt('差 '+RP_HC_S,X0+W,by-48,16,INK,{al:'right',a:seg(u,7.4,8.2)});
  });
  K.mtxt(RP_MV+' ×（1 − 0.0'+RP_H+'）＝ '+RP_CASH_S+' 億円',640,625,28,INK,{a:seg(u,7.4,8.2)*clamp(1-2*kz)});
  pill('差の分が、ヘアカット',640,625,TEAL,{size:22,a:clamp(2*kz-1)});
  rp_note(seg(u,.8,1.4))},'cool');
cap(.5,5.4,'始まりの日。借り手は債券を渡し、資金を受け取る。');
cap(5.8,9.4,'貸せる資金は、時価から 2％ 引いた額。');
cap(9.8,13.6,'差の 2.04 億円が、ヘアカットです。');ev(1.4,'whoosh');ev(3.6,'whoosh');ev(7.6,'ok');ev(10.2,'tick');

// ============================================================ 5. エンド日：戻りと利息
scene(15,'エンド：資金と利息を返す',TAG,(u,d,t)=>{K.bg('grid',t);
  const x0=160,x1=1120,ty=120,per=(x1-x0)/RP_DAYS,kp=ease(seg(u,.6,3));
  line(x0,ty,x1,ty,'rgba(147,160,181,.7)',2,{a:seg(u,.2,.8)});
  for(let i=0;i<=RP_DAYS;i++){line(x0+i*per,ty-7,x0+i*per,ty+7,DIM,1.5,{a:seg(u,.2,.8)});K.mtxt(String(i),x0+i*per,ty+26,14,DIM,{a:seg(u,.2,.8)})}
  txt('日',x1+30,ty,16,DIM,{al:'left',a:seg(u,.2,.8)});
  line(x0,ty,x0+(x1-x0)*kp,ty,GOLD,4,{glow:GOLD});
  circ(x0+(x1-x0)*kp,ty,8,GOLD,{glow:GOLD});
  pill('スタート',x0,ty-34,TEAL,{size:17,a:seg(u,.4,1)});
  pill('エンド',x1,ty-34,GOLD,{size:17,a:seg(u,2.4,3.2)});
  const a=seg(u,2.6,3.4);
  rp_pair(a,{y:300});
  K.link([[330,262],[950,262]],GOLD,{k:ease(seg(u,3.6,5.2)),arrow:1,dots:4,t});
  K.link([[950,332],[330,332]],TEAL,{k:ease(seg(u,5.4,7)),arrow:1,dots:4,t});
  pill('資金 '+RP_CASH_S+' 億円 ＋ 利息',640,228,GOLD,{size:19,a:seg(u,4.6,5.2)});
  pill('債券が戻る',640,372,TEAL,{size:19,a:seg(u,6.4,7)});
  const ca=seg(u,8,8.8),cb=seg(u,9.4,10.2);
  K.mtxt(rp_com(RP_CASH)+' × 0.0'+RP_R+' × '+RP_DAYS+' ÷ 365',380,490,28,INK,{a:ca});
  K.mtxt('＝ '+rp_com(RP_INT)+' 円（円未満切り捨て）',380,550,28,GOLD,{a:cb});
  K.num(960,500,RP_INT,{fmt:v=>rp_com(v),unit:'円',label:'利息（約 '+rp_man(RP_INT)+' 万円）',col:GOLD,size:52,a:cb});
  K.burst(960,500,seg(u,10,10.8),GOLD,{r0:90,r:40});
  rp_note(seg(u,.8,1.4))},'cool');
cap(.5,3.8,'7 日たって、終わりの日。');
cap(4.2,8.6,'借り手は、資金と利息を返し、債券を取り戻す。');
cap(9,14.4,'利息は日数に比例し、およそ 191.7 万円です。');ev(.6,'ping');ev(3.8,'whoosh');ev(5.6,'whoosh');ev(10,'ok');

// ============================================================ 6. 日数を動かす
scene(15,'日数を動かすと、利息は',TAG,(u,d,t)=>{K.bg('grid',t);
  const dn=Math.round(RP_DAYS+(3-RP_DAYS)*ease(seg(u,3,5.4))+(14-3)*ease(seg(u,6,9.6))+(RP_DAYS-14)*ease(seg(u,10.6,13.4)));
  const f=dd=>rp_int(RP_CASH,RP_R,dd)/1e4;
  const P=K.plot(40,70,830,540,{xr:[0,14],yr:[0,420],xt:[0,2,4,6,8,10,12,14],yt:[0,100,200,300,400],fx:v=>v+'日',xl:'期間（実日数）',yl:'利息（万円）'});
  K.fn(P,dd=>RP_CASH*RP_R*dd/(365*100)/1e4,{k:ease(seg(u,.3,2)),col:GOLD});
  const sa=seg(u,2.4,3);
  K.vline(P,dn,{to:f(dn),col:TEAL,a:sa});K.hline(P,f(dn),{to:dn,col:TEAL,a:sa});
  K.dot(P,dn,f(dn),{pulse:t,a:sa});
  K.slider(930,150,290,dn/14,'期間',{val:dn+' 日',a:sa});
  K.num(1075,280,rp_int(RP_CASH,RP_R,dn),{fmt:rp_com,unit:'円',label:'利息',col:GOLD,size:44,a:sa});
  K.num(1075,400,rp_int(RP_CASH,RP_R,dn)/1e4,{fmt:v=>v.toFixed(1),unit:'万円',label:'万円で見ると',col:INK,size:36,a:sa});
  txt('資金 '+RP_CASH_S+' 億円・年率 '+RP_R+'％・実日数 ÷ 365',1075,490,16,DIM,{w:700,a:sa});
  pill('日数が 2 倍なら、利息も 2 倍',1075,560,GREEN,{size:19,a:seg(u,10,10.8)});
  rp_note(seg(u,.8,1.4))},'cool');
cap(.5,5.4,'日数を動かすと、利息は、まっすぐ増える。');
cap(5.8,10.4,'日数が 2 倍なら、利息も 2 倍です。');
cap(10.8,14.6,'7 日で、およそ 191.7 万円。');ev(1.2,'tick');ev(4,'tick');ev(8,'tick');ev(12.6,'ok');

// ============================================================ 7. ヘアカットを動かす
scene(15,'ヘアカットを動かすと、資金は',TAG,(u,d,t)=>{K.bg('paper',t,{ground:false});
  const hh=Math.round(2*(RP_H+(0-RP_H)*ease(seg(u,2.6,4.4))+5*ease(seg(u,5.4,8.6))+(RP_H-5)*ease(seg(u,10.2,12.6))))/2;
  const cy=rp_cash(RP_MV,hh),it=rp_int(cy,RP_R,RP_DAYS);
  const X0=70,W=830,sc=W/RP_MV,cw=cy/1e8*sc,by=300,sa=seg(u,2,2.6);
  txt('担保の債券の時価  '+RP_MV+' 億円',X0,by-60,19,INK,{al:'left',w:700,a:seg(u,.3,.9)});
  rr(X0,by-30,W,60,4,{fill:'rgba(122,148,201,.18)',stroke:INK,lw:2,a:seg(u,.3,.9)});
  rr(X0,by-30,cw*ease(seg(u,.8,2.2)),60,4,{fill:'rgba(217,184,74,.30)',stroke:GOLD,lw:3,a:seg(u,.6,1)});
  const cwDraw=cw*ease(seg(u,.8,2.2));
  txt('貸せる資金',X0+Math.min(cwDraw,cw)/2,by,20,GOLD,{w:800,a:seg(u,1.6,2.2)});
  if(hh>0){const w=W-cw;line(X0+cw,by+40,X0+W,by+40,TEAL,3,{a:sa});line(X0+cw,by+32,X0+cw,by+48,TEAL,3,{a:sa});line(X0+W,by+32,X0+W,by+48,TEAL,3,{a:sa});
    txt('ヘアカット '+hh.toFixed(1)+'％',X0+cw+w/2,by+72,18,TEAL,{w:700,a:sa,al:'center'})}
  K.slider(X0+20,470,520,hh/10,'ヘアカット率',{val:hh.toFixed(1)+'％',a:sa,col:TEAL});
  K.num(1040,160,cy/1e8,{fmt:v=>v.toFixed(2),unit:'億円',label:'貸せる資金',col:GOLD,size:52,a:sa});
  K.num(1040,300,it,{fmt:rp_com,unit:'円',label:'7 日の利息（年率 '+RP_R+'％）',col:GREEN,size:40,a:sa});
  K.mtxt(RP_MV+' ×（1 − '+(hh/100).toFixed(3)+'）',1040,400,22,INK,{a:sa});
  pill('利率は '+RP_R+'％ のまま。変わるのは資金',640,640,TEAL,{size:20,a:seg(u,6,6.8)});
  rp_note(seg(u,.8,1.4))},'cool');
cap(.5,5,'ヘアカットを増やすと、貸せる資金は減る。');
cap(5.4,10,'利息の率は、1％ のまま。変わるのは、資金。');
cap(10.4,14.6,'2％ なら、99.96 億円。');ev(1.6,'tick');ev(3.6,'tick');ev(7,'tick');ev(12.4,'ok');

// ============================================================ 8. 値洗い
scene(15,'値洗い：時価が動いたら',TAG,(u,d,t)=>{K.bg('grid',t);
  const mv=Math.round(10*(RP_MV+(100-RP_MV)*ease(seg(u,2.6,4.8))+(104-100)*ease(seg(u,6.4,9))+(RP_MV-104)*ease(seg(u,10.4,12.6))))/10;
  const need=RP_CASH/(100-RP_H)*100/1e8;     // 貸した資金を担保でまかなうのに要る時価（億円）
  const lend=RP_CASH/1e8,short=Math.max(0,need-mv);
  const P=K.plot(40,70,830,540,{xr:[96,108],yr:[94,106],xt:[96,98,100,102,104,106,108],yt:[94,96,98,100,102,104,106],fx:v=>String(v),xl:'担保の時価（億円）',yl:'時価 ×（1 − ヘアカット率）'});
  K.band(P,{x:[96,need],col:RED,fillA:.10});
  K.fn(P,v=>v*(100-RP_H)/100,{k:ease(seg(u,.3,1.8)),col:GOLD});
  K.hline(P,lend,{label:'貸した資金 '+RP_CASH_S,k:seg(u,1.4,2.4),col:TEAL});
  const sa=seg(u,2,2.6);
  K.dot(P,mv,mv*(100-RP_H)/100,{pulse:t,a:sa,col:short>0?RED:GREEN});
  K.vline(P,mv,{to:mv*(100-RP_H)/100,a:sa,col:short>0?RED:GREEN});
  K.slider(930,150,290,(mv-96)/12,'担保の時価',{val:mv.toFixed(1)+' 億円',a:sa});
  K.num(1075,270,mv*(100-RP_H)/100,{fmt:v=>v.toFixed(2),unit:'億円',label:'時価 ×（1 − 0.02）',col:INK,size:38,a:sa});
  K.num(1075,390,short,{fmt:v=>v.toFixed(2),unit:'億円',label:'足りない担保（時価で）',col:short>0?RED:GREEN,size:38,a:sa});
  pill(short>0?'足りない → 追加の担保を求める':'足りている',1075,500,short>0?RED:GREEN,{size:18,a:sa});
  K.stamp('マージン・コール',1075,580,RED,seg(u,4.2,4.9)-seg(u,6,6.4),{size:28});
  rp_note(seg(u,.8,1.4))},'tense');
cap(.5,5.4,'期間中も、債券の時価は動きます。');
cap(5.8,10.2,'時価が足りなくなると、追加の担保を求めます。');
cap(10.6,14.6,'時価を見直すことを、値洗いといいます。');ev(1.6,'tick');ev(4.4,'alarm');ev(7.6,'ok');ev(12.4,'ok');

// ============================================================ 9. 現先と現担
scene(15,'国内の形：現先取引と現担取引',TAG,(u,d,t)=>{K.bg('grid',t);
  const [L,R]=K.split(seg(u,.2,.9),{lt:'現先取引',rt:'現担取引',lc:TEAL,rc:GOLD,y0:84,y1:664});
  const lx=L[0],rx=R[0],w=L[2],cy=L[1]+170;
  // 現先：売却して、あとで買い戻す
  K.node(lx+110,cy,170,70,'売り手',{icon:'office',col:TEAL,a:seg(u,1,1.6)});
  K.node(lx+w-110,cy,170,70,'買い手',{icon:'safe',col:GOLD,a:seg(u,1,1.6)});
  K.link([[lx+200,cy-14],[lx+w-200,cy-14]],TEAL,{k:ease(seg(u,2,3.2)),arrow:1,dots:2,t});
  K.link([[lx+w-200,cy+16],[lx+200,cy+16]],GOLD,{k:ease(seg(u,3.4,4.6)),arrow:1,dots:2,t});
  txt('債券を売る',lx+w/2,cy-44,17,TEAL,{w:700,a:seg(u,2.4,3)});
  txt('現金と交換',lx+w/2,cy+46,17,GOLD,{w:700,a:seg(u,3.8,4.4)});
  txt('のちに、決めた価額で買い戻す約束つき',lx+w/2,cy+112,18,INK,{a:seg(u,5,5.8)});
  // 現担：現金を担保に債券を貸し借り
  K.node(rx+110,cy,170,70,'債券の貸し手',{icon:'office',col:TEAL,a:seg(u,1,1.6)});
  K.node(rx+w-110,cy,170,70,'債券の借り手',{icon:'safe',col:GOLD,a:seg(u,1,1.6)});
  K.link([[rx+200,cy-14],[rx+w-200,cy-14]],TEAL,{k:ease(seg(u,6.2,7.4)),arrow:1,dots:2,t});
  K.link([[rx+w-200,cy+16],[rx+200,cy+16]],GOLD,{k:ease(seg(u,7.6,8.8)),arrow:1,dots:2,t});
  txt('債券を貸す',rx+w/2,cy-44,17,TEAL,{w:700,a:seg(u,6.6,7.2)});
  txt('現金を担保に',rx+w/2,cy+46,17,GOLD,{w:700,a:seg(u,8,8.6)});
  txt('期間のあと、同じ種類・同じ量の債券を返す',rx+w/2,cy+112,18,INK,{a:seg(u,9.2,10)});
  // 値洗いとマージン・コール
  const ta=seg(u,10.6,11.4);
  txt('ヘアカット・マージン・コール',lx+w/2,cy+190,18,DIM,{w:700,a:ta});
  pill('新現先：可　旧現先：なし',lx+w/2,cy+232,TEAL,{size:19,a:ta});
  txt('ヘアカット・マージン・コール',rx+w/2,cy+190,18,DIM,{w:700,a:ta});
  pill('現担：可',rx+w/2,cy+232,GOLD,{size:19,a:ta});
  rp_note(seg(u,.8,1.4))},'cool');
cap(.5,5.6,'国内では、現先取引と現担取引に分かれます。');
cap(6,10.6,'現先は、買戻しの約束つきで債券を売る形。');
cap(11,14.6,'現担は、現金を担保にした債券の貸し借り。');ev(1.2,'tick');ev(2.4,'whoosh');ev(6.4,'whoosh');ev(10.8,'ok');

// ============================================================ 10. GC と SC
scene(14,'GC と SC：担保の銘柄をどう扱うか',TAG,(u,d,t)=>{K.bg('paper',t,{ground:false});
  const names=['銘柄 A','銘柄 B','銘柄 C','銘柄 D'],bx=i=>560+i*200;
  const lane=(y,label,sub,sub2,col,a)=>{rr(40,y-95,1200,190,18,{stroke:col,lw:2,fill:'rgba(8,16,30,.55)',a});
    txt(label,150,y-64,26,col,{w:900,a});txt(sub,150,y-30,17,INK,{a});txt(sub2,150,y-6,17,DIM,{a});K.node(150,y+52,200,56,'貸し手',{icon:'safe',col,a})};
  lane(180,'GC','銘柄を問わない','資金取引的な性格',TEAL,seg(u,.3,1));
  lane(440,'SC','特定の銘柄を手当て','債券貸借的な性格',GOLD,seg(u,.3,1));
  names.forEach((n,i)=>{K.doc(bx(i),150,{s:.8,col:TEAL,label:n,a:seg(u,.8+i*.2,1.4+i*.2)});K.doc(bx(i),410,{s:.8,col:GOLD,label:n,a:seg(u,.8+i*.2,1.4+i*.2)});
    check(bx(i)+50,112,22,GREEN,seg(u,2.4+i*.5,3+i*.5))});
  pill('どれでもよい',bx(3)+0,255,GREEN,{size:18,a:seg(u,4.6,5.2)});
  names.forEach((n,i)=>{if(i!==2)K.cross(bx(i)+50,372,22,RED,seg(u,6.4,7))});
  check(bx(2)+50,372,24,GREEN,seg(u,6.4,7));
  const sp=seg(u,8.6,9.4)-seg(u,12.4,13.2);
  if(sp>0){K.spot(bx(2),420,120,.62*sp)}
  pill('この銘柄でなければならない',bx(2),515,GOLD,{size:19,a:seg(u,7.2,8)});
  rp_note(seg(u,.8,1.4))},'cool');
cap(.5,5.2,'GC は、銘柄を問わない。資金の取引に近い。');
cap(5.6,9.2,'SC は、特定の銘柄を手当てする取引。');
cap(9.6,13.6,'債券の貸し借りに近い性格です。');ev(1.4,'tick');ev(3,'tick');ev(6.8,'tick');ev(9,'ping');

// ============================================================ 11. 市場の区分と指標金利
scene(15,'海外の区分と、翌日物の指標金利',TAG,(u,d,t)=>{K.bg('desk',t,{ground:false});
  txt('海外のある大きな国債市場：決済・清算の場で分ける',640,64,22,GOLD,{w:800,a:seg(u,.3,.9)});
  const zs=[['三者間',60,TEAL,'三者間の決済の場で、清算・決済','ディーラーと顧客の取引'],['清算なしの二者間',460,BLUE,'三者間の仕組みの外で決済','中央清算はされない'],['清算付きの二者間',860,GOLD,'清算機関が間に入る','多者間のネッティング']];
  zs.forEach((z,i)=>{const a=seg(u,.8+i*.5,1.5+i*.5);
    K.zone(z[1],110,360,230,z[0],z[2],{a});
    txt(z[3],z[1]+180,200,17,INK,{a});txt(z[4],z[1]+180,240,17,DIM,{a})});
  // 指標金利へ集める
  K.node(640,520,260,84,'指標金利',{icon:'db',col:GREEN,sub:'翌日物・担保つき',a:seg(u,4,4.8)});
  const f1=ease(seg(u,5,6.6)),f2=ease(seg(u,6.4,8));
  K.link([[240,340],[240,480],[510,500]],TEAL,{k:f1,arrow:1,dots:3,t});
  K.link([[1040,340],[1040,480],[770,500]],GOLD,{k:f2,arrow:1,dots:3,t});
  pill('算出に使う取引データ',240,440,GREEN,{size:16,a:seg(u,6,6.8)});
  pill('算出に使う取引データ',1040,440,GREEN,{size:16,a:seg(u,7.4,8.2)});
  const ea=seg(u,9.6,10.4),eb=seg(u,11,11.8);
  pill('除く：関連会社どうし／先日付の決済',640,610,RED,{size:17,a:ea});
  pill('清算付きの DVP の区分は、最も低いレートの取引量 20％ も除く',640,656,RED,{size:17,a:eb});
  rp_note(seg(u,.8,1.4))},'cool');
cap(.5,5.6,'海外の大きな市場は、決済と清算の場で分ける。');
cap(6,10.6,'翌日物の指標金利は、一部の区分の取引から出す。');
cap(11,14.6,'関連会社どうしなどは、除きます。');ev(1.6,'tick');ev(5.4,'whoosh');ev(7,'whoosh');ev(9.8,'tick');

// ============================================================ 12. 実務者の見方：定義の列
scene(15,'実務の目：ヘアカットの置き方',TAG,(u,d,t)=>{K.bg('desk',t,{ground:false});
  const cols=['資金の額','担保の時価','ヘアカット率','期間','日数計算の基準','置き方の定義'];
  cols.forEach((c,i)=>{const a=seg(u,.3+i*.35,.9+i*.35);pill(c,130+i*204,92,i===5?GOLD:TEAL,{size:17,a})});
  const alt=Math.round(rp_yen(RP_MV)/(1+RP_H/100)),altI=rp_int(alt,RP_R,RP_DAYS);
  K.table(60,150,{cols:[{label:'ヘアカットの置き方',w:380},{label:'資金（億円）',w:200,al:'r'},{label:'7 日の利息（円）',w:260,al:'r'}],
    rows:[['担保の時価に対する割合（この例）',{s:RP_CASH_S,col:GOLD},{s:rp_com(RP_INT),col:GOLD}],['資金に対する割合（別の置き方の例）',{s:rp_oku(alt),col:TEAL},{s:rp_com(altI),col:TEAL}]],
    k:seg(u,3.2,6.6)*2,rowH:64,hdrH:48,size:20,col:GOLD,mono:false,a:seg(u,3,3.6)});
  const da=seg(u,7.4,8.2);
  K.num(1080,300,(alt-RP_CASH)/1e8,{fmt:v=>v.toFixed(2),unit:'億円',label:'資金の差',col:RED,size:50,a:da});
  K.num(1080,420,altI-RP_INT,{fmt:rp_com,unit:'円',label:'利息の差',col:RED,size:38,a:da});
  txt('どちらも「ヘアカット 2％」と書ける',640,500,20,INK,{w:700,a:seg(u,8.8,9.6)});
  pill('定義の列を添えれば、取りちがえない',640,580,GREEN,{size:21,a:seg(u,10.6,11.4)});
  txt('別の置き方：資金 ＝ 時価 ÷（1 ＋ 2％）。説明のための例',640,646,15,DIM,{a:seg(u,8.8,9.6)});
  rp_note(seg(u,.8,1.4))},'cool');
cap(.5,5,'データには、定義の列を添えます。');
cap(5.4,10.4,'ヘアカットの置き方は、資料で違うからです。');
cap(10.8,14.6,'置き方で、貸せる資金が変わります。');ev(.8,'tick');ev(4.4,'tick');ev(7.6,'no');ev(11,'ok');

// ============================================================ 13. 落とし穴
scene(15,'落とし穴：率・形・軸',TAG,(u,d,t)=>{K.bg('desk',t,{ground:false});
  const c1=230,c2=640,c3=1050;
  [['① 利息の率ではない',c1],['② 売買に見えて貸し借り',c2],['③ 別の軸の言葉',c3]].forEach((h,i)=>txt(h[0],h[1],96,21,GOLD,{w:800,a:seg(u,.3+i*4.2,.9+i*4.2)}));
  // ① ヘアカット率 と 年率
  const a1=seg(u,.8,1.6),sc=3.2;
  rr(c1-130,170,260,46,4,{fill:'rgba(122,148,201,.18)',stroke:INK,lw:2,a:a1});
  rr(c1-130,170,260*(100-RP_H)/100,46,4,{fill:'rgba(217,184,74,.30)',stroke:GOLD,lw:2,a:a1});
  txt('時価 '+RP_MV,c1-130,150,16,INK,{al:'left',a:a1});txt('ヘアカット '+RP_H+'％：貸す資金を',c1,262,17,TEAL,{w:700,a:seg(u,1.8,2.4)});
  txt('時価より小さくする割合',c1,290,17,TEAL,{w:700,a:seg(u,1.8,2.4)});txt('年率 '+RP_R+'％：資金にかかる利息の率',c1,350,17,GREEN,{w:700,a:seg(u,2.6,3.2)});
  K.cross(c1,430,34,RED,seg(u,3.4,4));txt('2％ を利息に足さない',c1,490,18,RED,{w:700,a:seg(u,3.4,4)});
  // ② 売買の形 / 貸し借り
  const a2=seg(u,5,5.8);
  K.node(c2-85,230,150,66,'売る側',{icon:'office',col:TEAL,a:a2});K.node(c2+85,230,150,66,'買う側',{icon:'safe',col:GOLD,a:a2});
  txt('形：売却と、買戻しの約束',c2,320,17,INK,{a:seg(u,5.8,6.4)});
  K.link([[c2+120,380],[c2-120,380]],GOLD,{k:ease(seg(u,6.6,7.6)),arrow:1,dots:2,t,a:seg(u,6.6,7)});
  txt('資金を借りる取引として使われる',c2,420,17,GOLD,{w:700,a:seg(u,7.4,8.2)});
  // ③ GC と、清算機関のサービスの名前、区分の軸
  const a3=seg(u,9.2,10);
  pill('国内の GC',c3-80,200,TEAL,{size:19,a:a3});txt('取引の性格の言葉',c3+10,242,16,INK,{a:a3});
  pill('海外の清算機関のサービス名',c3,300,GOLD,{size:16,a:seg(u,10,10.8)});txt('同じ語ではない',c3,340,17,INK,{a:seg(u,10,10.8)});
  txt('国内：取引の法的な形で分ける',c3,400,16,TEAL,{a:seg(u,11,11.8)});
  txt('海外：決済・清算の場で分ける',c3,436,16,GOLD,{a:seg(u,11.4,12.2)});
  pill('資料が分けている軸を、確かめる',640,600,GREEN,{size:20,a:seg(u,12.8,13.6)});
  rp_note(seg(u,.8,1.4))},'tense');
cap(.5,5,'ヘアカット率は、利息の率ではありません。');
cap(5.4,10,'現先は売買に見えて、資金の貸し借りです。');
cap(10.4,14.6,'国内の分け方と海外の区分は、別の軸です。');ev(1.6,'tick');ev(3.6,'no');ev(7,'tick');ev(10.2,'tick');

// ============================================================ 14. まとめ
scene(12,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});
  K.recap(u,['スタートで資金と債券を交換、エンドで戻す','貸せる資金 ＝ 時価 ×（1 − ヘアカット率）','利息 ＝ 資金 × 年率 × 日数 ÷ 365（この例の約束）','売買の形でも、中身は資金の貸し借り'],{col:GOLD,step:1.5})},'bright');
cap(.5,5.6,'お金と債券を交換し、終わりに戻す。利息が付く。');
cap(6,11.4,'ヘアカットで、貸せる資金は決まります。');ev(.8,'tick');ev(2.3,'tick');ev(3.8,'tick');ev(5.3,'ok');

// ============================================================ 15. しめ
scene(14,'',TAG,(u,d,t)=>{endcard(u,t,'債券を担保に、お金を借りる。','しくみの説明であり、投資の助言ではありません');
  txt('数字はすべて架空の例です',640,440,20,DIM,{a:seg(u,2.4,3.2)})},'bright');
cap(.8,7,'債券を担保に、お金を貸し借りする取引。');ev(2,'big');
