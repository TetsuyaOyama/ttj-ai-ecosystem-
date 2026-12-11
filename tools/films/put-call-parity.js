// プット・コール・パリティ — コールとプットを結ぶ等式（指数オプション 第 8 章）
// 筋：架空の指数 X の、同じ権利行使価格・同じ満期のコールとプット 1 組を最後まで追う。
//   満期の損益を足す → 2 つの組み合わせの満期の価値 → 割引 → 今の費用 → プットを出す
//   → 市場の値がずれたとき → 配当 → 建玉の関係 → 落とし穴
const TAG=['PUT-CALL PARITY','#B79CF2'];
const PC_V='#B79CF2';

// ---------------------------------------------------------------- 前提（画面の数字はすべてここから計算する）
const PC_S=1000,PC_K=1000;              // 原資産の値段 S、権利行使価格 K（ポイント）
const PC_R=1,PC_T=.25;                  // 金利 r（年 1％・連続複利）、満期までの年 T
const PC_C=40;                          // コールの値段 C（架空。基準の例の理論価格を丸めた値）
const PC_MULT=1000;                     // 乗数（1 ポイント ＝ 1,000 円）
const PC_PM=38;                         // 市場のプットの値段（架空）
const PC_D=5;                           // 配当の現在価値の例（説明用の架空の値。配当を扱う場面だけ）
const pc_kdf=(r,T)=>PC_K*Math.exp(-r/100*T);                  // K × e^(−rT)
const PC_KD=Math.round(pc_kdf(PC_R,PC_T)*100)/100;           // 997.50（小数第 2 位まで）
const PC_DF=Math.exp(-PC_R/100*PC_T);                         // 割引係数 約 0.9975
const PC_P=PC_C-PC_S+PC_KD;                                   // パリティが示すプット ＝ C − S ＋ K × e^(−rT)
const PC_TOT=PC_C+PC_KD;                                      // A の今の費用（＝ B の今の費用）
const PC_COSTB=PC_P+PC_S;
const PC_DIFF=PC_S-PC_KD;                                     // S − K × e^(−rT) ＝ C − P
const pc_c=(v,d)=>{d=d==null?2:d;const s=Math.abs(v).toFixed(d),p=s.split('.');p[0]=p[0].replace(/\B(?=(\d{3})+(?!\d))/g,',');return(v<0&&+s>0?K.MINUS:'')+p.join('.')};
const pc_note=a=>txt('説明用の例（架空の指数 X・乗数 1,000 円）',1240,700,14,DIM,{al:'right',a:a==null?1:a});
const pc_call=S=>Math.max(S-PC_K,0),pc_putS=S=>-Math.max(PC_K-S,0);   // 満期の受け取り額：コールの買い、プットの売り

// ---------------------------------------------------------------- 横の積み棒：今の費用（A：債券＋コール、B：原資産＋プット）
// X(v)：右端 xe を TOT に固定し、sc（1 ポイントあたりの px）で拡大する。左は L で切る。
function pc_bars(o){
  const sc=o.sc,xe=o.xe,L=o.left??70,a=o.a??1,yA=o.yA,yB=o.yB,h=o.h??58,D=o.D||0,kP=o.kP??1,al=o.al||[1,1,1,1];
  const X=v=>xe-(PC_TOT-v)*sc,Sd=PC_S-D,Pp=PC_P+D;
  const seg1=(y,v0,v1,col,name,val,al_,outPos)=>{
    if(al_<=0)return;const x1=Math.max(X(v0),L),x2=X(v1);if(x2<=L+1)return;const w=x2-x1;
    x.save();x.globalAlpha*=a*al_;x.beginPath();x.rect(L,y-4,1280-L,h+8);x.clip();
    rr(x1,y,w,h,0,{fill:mix(col,'#08101e',.72),stroke:col,lw:2.5});x.restore();
    const cx=(x1+x2)/2;
    if(w>=110){txt(name,cx,y+h*.32,17,INK,{w:700,a:a*al_});K.mtxt(val,cx,y+h*.72,20,col,{w:700,a:a*al_})}
    else if(outPos==='t'){txt(name,cx,y-46,17,INK,{w:700,a:a*al_});K.mtxt(val,cx,y-22,20,col,{w:700,a:a*al_})}
    else{txt(name,cx,y+h+22,17,INK,{w:700,a:a*al_});K.mtxt(val,cx,y+h+46,20,col,{w:700,a:a*al_})}};
  seg1(yA,0,PC_KD,BLUE,'債券（満期に K を受け取る）',pc_c(PC_KD),al[0]);
  seg1(yA,PC_KD,PC_TOT,GOLD,'コール C',pc_c(PC_C),al[1],'t');
  seg1(yB,0,Sd,GREEN,D>0.05?'原資産  S − D':'原資産  S',pc_c(Sd),al[2]);
  if(kP>0)seg1(yB,Sd,Sd+Pp*kP,TEAL,'プット P',pc_c(Pp*kP),al[3],'b');
  return {X}}

// ---------------------------------------------------------------- 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('grid',t);
  const dm=1-.6*seg(u,2.6,3.4);
  const P=K.plot(160,330,960,300,{xr:[900,1100],yr:[-110,110],xt:[],yt:[],grid:false,frame:false,a:seg(u,.2,.8)});
  K.fn(P,pc_call,{k:ease(seg(u,.4,1.8)),col:GOLD,a:dm});
  K.fn(P,pc_putS,{k:ease(seg(u,1,2.4)),col:TEAL,a:dm});
  K.fn(P,S=>S-PC_K,{k:ease(seg(u,2.6,3.8)),col:PC_V,lw:5});
  title('プット・コール・パリティ','コールとプットを結ぶ等式',seg(u,.4,1.4),{y:190,size:62,k:'指数オプション',kc:PC_V})},'cool');
cap(.6,5.6,'コールの値段から、プットの値段が決まる。');ev(.5,'ping');ev(2.6,'whoosh');ev(3.6,'tick');

// ---------------------------------------------------------------- 2. つかみ
scene(13,'コールがわかれば、プットもわかる？',TAG,(u,d,t)=>{K.bg('grid',t);
  K.qa(u,['コールの値段がわかれば、','プットの値段もわかるか'],{sub:'同じ権利行使価格・同じ満期のコールとプットは、1 本の等式で結ばれている',col:PC_V});
  const items=[['損益図を足す','1 本の直線になる',GOLD],['2 つの組み合わせ','満期の価値が同じ',TEAL],['今の値段も同じ','だから等式が成り立つ',GREEN]];
  items.forEach((it,i)=>{const a=seg(u,7.4+i*1.3,8.1+i*1.3),px=230+i*410;
    pill(it[0],px,590,it[2],{size:22,a});txt(it[1],px,632,18,INK,{a})})},'cool');
cap(.5,6.2,'コールの値段がわかれば、プットの値段もわかる？');
cap(6.6,10.4,'同じ権利行使価格、同じ満期なら、わかります。');
cap(10.8,12.8,'その等式を、順に見ます。');ev(.5,'ping');ev(7.6,'tick');ev(8.9,'tick');ev(10.2,'tick');

// ---------------------------------------------------------------- 3. 例の前提
scene(14,'最後まで追う、コールとプット 1 組',TAG,(u,d,t)=>{K.bg('paper',t);
  pill('説明用の例：架空の指数 X',640,56,PC_V,{size:20,a:seg(u,.2,.8)});
  const P=K.plot(40,96,600,500,{xr:[900,1100],yr:[0,110],xt:[900,950,1000,1050,1100],yt:[0,50,100],fx:v=>pc_c(v,0),xl:'満期の指数 S_T',yl:'満期の受け取り額（買い手）',a:seg(u,.6,1.2)});
  K.fn(P,pc_call,{k:ease(seg(u,1,3)),col:GOLD});
  K.fn(P,S=>Math.max(PC_K-S,0),{k:ease(seg(u,2,4)),col:TEAL});
  K.vline(P,PC_K,{label:'権利行使価格 1,000',k:seg(u,1.4,2.4),col:PC_V});
  K.legend(P.x0+150,P.y0+60,[[GOLD,'コール（買う権利）'],[TEAL,'プット（売る権利）']],{col:true,a:seg(u,3.6,4.2)});
  K.table(680,100,{cols:[{label:'条件',w:230},{label:'この例',w:320,al:'r'}],
    rows:[['原資産の値段 S',pc_c(PC_S,0)],['権利行使価格 K',pc_c(PC_K,0)],['金利 r','年 '+PC_R+'％（連続複利）'],['満期まで T',PC_T.toFixed(2)+' 年'],['型','ヨーロピアン・配当なし'],['乗数','1 ポイント ＝ '+pc_c(PC_MULT,0)+' 円']],
    k:seg(u,3.2,7.4)*6,rowH:46,size:19,col:PC_V,hdrH:42,a:seg(u,3,3.6)});
  K.num(800,520,PC_C,{fmt:v=>pc_c(v,0),unit:'ポイント',label:'コールの値段 C（架空）',col:GOLD,size:52,a:seg(u,8.6,9.4)});
  K.num(1110,520,0,{fmt:()=>'？',label:'プットの値段 P',col:TEAL,size:52,a:seg(u,10.4,11.2)});
  pc_note(seg(u,.8,1.4))},'cool');
cap(.5,5.4,'最後まで追うのは、架空の指数 X の、コールとプット 1 組。');
cap(5.8,9.6,'権利行使価格も、満期も、同じ組です。');
cap(10,13.6,'コールは 40。プットは、これから出します。');ev(.6,'ping');ev(3.4,'tick');ev(8.8,'ok');ev(10.6,'tick');

// ---------------------------------------------------------------- 4. コールの買い ＋ プットの売り ＝ 直線
scene(17,'コールの買い ＋ プットの売り',TAG,(u,d,t)=>{K.bg('grid',t);
  const P=K.plot(40,70,830,560,{xr:[900,1100],yr:[-100,100],xt:[900,950,1000,1050,1100],yt:[-100,-50,0,50,100],fx:v=>pc_c(v,0),fy:v=>K.fmt(v),xl:'満期の指数 S_T',yl:'満期の受け取り額（ポイント）',zero:true});
  const dim=1-.62*seg(u,7,8);
  K.fn(P,pc_call,{k:ease(seg(u,.5,2.4)),col:GOLD,a:dim});
  K.fn(P,pc_putS,{k:ease(seg(u,3.8,5.6)),col:TEAL,a:dim});
  K.payoff(P,[{type:'call',side:1,strike:PC_K},{type:'put',side:-1,strike:PC_K}],{k:ease(seg(u,7.4,9.6)),col:PC_V});
  txt('コールの買い',P.X(1075),P.Y(34)-16,18,GOLD,{a:seg(u,1.8,2.4)*dim,w:700});
  txt('プットの売り',P.X(925),P.Y(-34)+18,18,TEAL,{a:seg(u,5,5.6)*dim,w:700});
  const S=PC_K+60*ease(seg(u,3.2,5))-120*ease(seg(u,6.4,9))+120*ease(seg(u,10,12.4))-120*ease(seg(u,12.8,14.8))+60*ease(seg(u,15,16.4));
  const ca=seg(u,2.6,3.2),pa=seg(u,5.6,6.2),sm=seg(u,9.2,9.8);
  K.vline(P,S,{col:PC_V,a:ca});
  K.dot(P,S,pc_call(S),{col:GOLD,r:5,a:ca});
  K.dot(P,S,pc_putS(S),{col:TEAL,r:5,a:pa});
  K.dot(P,S,S-PC_K,{col:PC_V,r:7,a:sm,pulse:t});
  K.slider(930,130,290,(S-900)/200,'満期の指数 S_T',{val:pc_c(S,0),col:PC_V,a:ca});
  K.num(1075,230,pc_call(S),{fmt:v=>K.signed(v,0,''),label:'コールの買い',col:GOLD,size:40,a:ca});
  K.num(1075,340,pc_putS(S),{fmt:v=>K.signed(v,0,''),label:'プットの売り',col:TEAL,size:40,a:pa});
  K.num(1075,460,S-PC_K,{fmt:v=>K.signed(v,0,''),label:'足した合計',col:PC_V,size:48,a:sm});
  txt('＝ S_T − K',1075,520,20,PC_V,{w:700,a:seg(u,10.4,11.2)});
  pill('満期に K を払って原資産を手に入れるのと、同じ形',455,656,PC_V,{size:19,a:seg(u,14.8,15.6)});
  txt('代金（プレミアム）は含めない。満期の受け取り額だけ',60,700,14,DIM,{al:'left',a:seg(u,.6,1.2)});
  pc_note()},'cool');
cap(.4,3.6,'まず、コールの買い。上がるほど増えます。');
cap(3.8,7.2,'プットの売りは、下がるほど損が増える形。');
cap(7.4,16.6,'2 つを足すと、1 本の直線。原資産を K で買うのと同じ形です。');ev(.6,'tick');ev(3.9,'tick');ev(7.5,'whoosh');ev(9.6,'ok');

// ---------------------------------------------------------------- 5. 2 つの組み合わせ：満期の価値
const PC_B0=880,pc_y=v=>640-(v-PC_B0)*1.7,PC_CA=250,PC_CB=560,PC_CW=170;
function pc_cols(ST,a){
  const top=Math.max(ST,PC_K),blk=(cx,v0,v1,col,label)=>{const y1=pc_y(v1),y0=pc_y(v0),h=y0-y1;if(h<=.5)return;
    rr(cx-PC_CW/2,y1,PC_CW,h,3,{fill:mix(col,'#0b1626',.72),stroke:col,lw:2.5,a});
    if(h>=28)txt(label,cx,(y0+y1)/2,17,INK,{w:700,a})};
  blk(PC_CA,PC_B0,PC_K,BLUE,'債券（K を受け取る）');if(ST>PC_K)blk(PC_CA,PC_K,ST,GOLD,'コール');
  blk(PC_CB,PC_B0,ST,GREEN,'原資産  S_T');if(ST<PC_K)blk(PC_CB,ST,PC_K,TEAL,'プット');
  [PC_CA,PC_CB].forEach(cx=>{rr(cx-PC_CW/2-3,pc_y(PC_B0+16),PC_CW+6,9,0,{fill:'#0b1626',a});line(cx-PC_CW/2-4,pc_y(PC_B0+14),cx+PC_CW/2+4,pc_y(PC_B0+18),INK,2,{a});line(cx-PC_CW/2-4,pc_y(PC_B0+18),cx+PC_CW/2+4,pc_y(PC_B0+22),INK,2,{a})});
  line(PC_CA-PC_CW/2-14,pc_y(top),PC_CB+PC_CW/2+14,pc_y(top),PC_V,2.5,{dash:[8,6],a,glow:PC_V,blur:8});
  line(PC_CA-PC_CW/2-14,pc_y(PC_K),PC_CA-PC_CW/2,pc_y(PC_K),DIM,1.5,{a});
  return top}
scene(17,'2 つの組み合わせの、満期の価値',TAG,(u,d,t)=>{K.bg('paper',t);
  const ST=PC_K+100*ease(seg(u,2.6,5))-200*ease(seg(u,6,10.6))+100*ease(seg(u,11.4,13.2));
  const ca=seg(u,.6,1.4),top=pc_cols(ST,ca);
  const A=Math.max(ST-PC_K,0)+PC_K,B=Math.max(PC_K-ST,0)+ST;
  txt('A：コールの買い ＋ 債券',PC_CA,668,18,GOLD,{w:700,a:ca});txt('B：プットの買い ＋ 原資産',PC_CB,668,18,TEAL,{w:700,a:ca});
  K.mtxt(pc_c(A,0),PC_CA,pc_y(top)-24,24,GOLD,{a:ca});K.mtxt(pc_c(B,0),PC_CB,pc_y(top)-24,24,TEAL,{a:ca});
  txt('K ＝ '+pc_c(PC_K,0),PC_CA-PC_CW/2-18,pc_y(PC_K),15,DIM,{al:'right',a:ca});
  const sa=seg(u,2,2.8);
  K.slider(900,140,320,(ST-900)/200,'満期の指数 S_T',{val:pc_c(ST,0),col:PC_V,a:sa});
  K.num(1000,260,A,{fmt:v=>pc_c(v,0),label:'A の満期の価値',col:GOLD,size:46,a:sa});
  K.num(1000,370,B,{fmt:v=>pc_c(v,0),label:'B の満期の価値',col:TEAL,size:46,a:sa});
  const up=ST>PC_K+.001;
  pill(up?'指数が K より大きい：どちらも S_T':'指数が K 以下：どちらも K',1030,470,PC_V,{size:18,a:sa});
  txt(up?'A：コールを使い、K を払って原資産を得る':'A：コールは使わず、債券から K を受け取る',1030,530,17,INK,{a:sa,w:600});
  txt(up?'B：プットは使わず、原資産を持っている':'B：プットを使い、原資産を K で売る',1030,562,17,INK,{a:sa,w:600});
  K.stamp('満期の価値は同じ',1050,640,GREEN,seg(u,13.8,14.6),{size:30,fade:seg(u,16,16.8)});
  txt('目盛は 880 から（棒の下のほうは省いて描く）',60,700,14,DIM,{al:'left',a:ca});
  pc_note()},'cool');
cap(.5,4.6,'2 つの組み合わせを、並べます。');
cap(5,11,'満期の指数を動かしても、棒の高さはいつも同じ。');
cap(11.4,16.6,'同じ満期の価値なら、今の費用も同じはずです。');ev(.8,'tick');ev(2.8,'tick');ev(6,'whoosh');ev(13.8,'big');

// ---------------------------------------------------------------- 6. 割引：満期の K を、今の価値に
scene(15,'割引：満期の K を、今の価値に直す',TAG,(u,d,t)=>{K.bg('grid',t);
  const r=1+4*ease(seg(u,4.6,7.4))-4*ease(seg(u,11,13)),T=PC_T+1.75*ease(seg(u,7.8,10.4))-1.75*ease(seg(u,11,13));
  const kd=pc_kdf(r,T),df=Math.exp(-r/100*T);
  const P=K.plot(40,70,830,560,{xr:[0,2],yr:[880,1010],xt:[0,.25,.5,1,1.5,2],yt:[880,900,920,940,960,980,1000],fx:v=>String(v),xl:'満期までの年 T',yl:'今の価値（満期に K を受け取る約束）'});
  K.hline(P,PC_K,{label:'満期に受け取る K ＝ 1,000',col:GOLD,k:ease(seg(u,.4,1.6))});
  K.fn(P,Tv=>pc_kdf(PC_R,Tv),{k:ease(seg(u,1,3)),col:BLUE,a:1-.55*seg(u,4.6,5.2)});
  if(u>4.6)K.fn(P,Tv=>pc_kdf(r,Tv),{col:PC_V,lw:3.5});
  const da=seg(u,2.6,3.2);
  K.vline(P,T,{to:kd,col:BLUE,a:da});
  K.gap(P,T,kd,PC_K,{col:RED,label:'差 '+pc_c(PC_K-kd,2),a:da,k:1});
  K.dot(P,T,kd,{col:u>4.6?PC_V:BLUE,r:7,pulse:t,a:da,label:pc_c(kd,2),at:'b'});
  const sa=seg(u,3.4,4);
  K.slider(900,130,320,r/5,'金利 r（年・連続複利）',{val:r.toFixed(r%1<.005||r%1>.995?0:1)+'％',col:PC_V,a:sa});
  K.slider(900,215,320,T/2,'満期までの年 T',{val:T.toFixed(2)+' 年',col:BLUE,a:sa});
  K.num(1060,345,kd,{fmt:v=>pc_c(v,2),label:'K × e^(−rT)（今の価値）',col:u>4.6?PC_V:BLUE,size:46,a:sa});
  K.num(1060,455,df,{fmt:v=>v.toFixed(4),label:'割引係数 e^(−rT)',col:INK,size:36,a:sa});
  pill('金利が高いほど、期間が長いほど、小さい',455,656,PC_V,{size:19,a:seg(u,8.6,9.4)*(1-seg(u,10.8,11.4))});
  pill('例：1,000 は、今の価値で '+pc_c(PC_KD,2),455,656,BLUE,{size:19,a:seg(u,13.2,14)});
  pc_note()},'cool');
cap(.5,5,'満期に受け取る K は、今の価値に直して比べます。');
cap(5.4,10.4,'金利が高いほど、期間が長いほど、小さくなる。');
cap(10.8,14.6,'例では、1,000 が 997.50 になります。');ev(1.2,'tick');ev(2.8,'tick');ev(5,'whoosh');ev(8,'whoosh');ev(13.4,'ok');

// ---------------------------------------------------------------- 7. 今の費用も同じ：棒の長さをそろえる
scene(16,'今の費用も同じ',TAG,(u,d,t)=>{K.bg('paper',t);
  const z=ease(seg(u,7,10)),sc=.8+(6-.8)*z,xe=(120+PC_TOT*.8)+(1000-(120+PC_TOT*.8))*z;
  const yA=170,yB=340,h=60,kP=ease(seg(u,3.6,6));
  const al=[seg(u,.6,1.4),seg(u,1.6,2.2),seg(u,2.8,3.4),1];
  const B=pc_bars({sc,xe,yA,yB,h,kP,al,a:1});
  txt('A：コールの買い ＋ 債券',70,yA-30,18,GOLD,{al:'left',w:700,a:al[0]});
  txt('B：プットの買い ＋ 原資産',70,yB-30,18,TEAL,{al:'left',w:700,a:al[2]});
  pill('今の費用を、棒の長さで比べる',640,64,PC_V,{size:19,a:seg(u,.2,.8)});
  const xt=B.X(PC_TOT),ga=seg(u,3,3.8);
  line(xt,yA-8,xt,yB+h+8,PC_V,2.5,{dash:[7,6],a:ga,glow:PC_V,blur:8});
  txt('A の合計 '+pc_c(PC_TOT),Math.min(xt+16,1060),yA+h/2,18,PC_V,{al:'left',w:700,a:ga*(1-seg(u,7,8))});
  K.burst(B.X(PC_TOT),yB+h/2,seg(u,6,6.8),PC_V,{r0:20,r:40});
  // 拡大して見える、2.50 の差
  const xa=B.X(PC_KD),xs=B.X(PC_S),gz=seg(u,9.6,10.6);
  if(gz>0){line(xa,yA+h+2,xa,yB-2,BLUE,2,{dash:[4,5],a:gz});line(xs,yA+h+2,xs,yB-2,GREEN,2,{dash:[4,5],a:gz});
    const my=(yA+h+yB)/2;arrow(xa,my,xs,my,PC_V,{lw:3,a:gz,h:9});
    txt('C − P ＝ S − K × e^(−rT) ＝ '+pc_c(PC_DIFF),xa-14,my,20,PC_V,{al:'right',w:800,a:gz});
    txt('（ここを 6 倍に拡大）',xt+16,yA+h/2,16,DIM,{al:'left',a:gz})}
  const e1=seg(u,11,11.8),e2=seg(u,11.9,12.7);
  K.mtxt('A：'+pc_c(PC_C)+' ＋ '+pc_c(PC_KD)+' ＝ '+pc_c(PC_TOT),640,520,26,GOLD,{a:e1});
  K.mtxt('B：'+pc_c(PC_P)+' ＋ '+pc_c(PC_S)+' ＝ '+pc_c(PC_COSTB),640,570,26,TEAL,{a:e2});
  pill('C ＋ K × e^(−rT) ＝ P ＋ S',640,640,PC_V,{size:22,a:seg(u,13.6,14.4)});
  pc_note()},'cool');
cap(.5,5,'A はコールと債券。B はプットと原資産。');
cap(5.4,9.6,'プットは、A と同じ長さになるまで伸びます。');
cap(10,15.6,'コールとプットの差は 2.50。式の両辺も、2.50。');ev(.8,'tick');ev(2,'tick');ev(6,'ok');ev(8,'whoosh');ev(10.2,'tick');ev(13.8,'big');

// ---------------------------------------------------------------- 8. 式からプットを出す
scene(14,'式からプットを出す',TAG,(u,d,t)=>{K.bg('grid',t);
  const Z=250,SC=.3,X0=110,CW=104,GAP=40,vy=v=>Z-v*SC;
  const steps=[[0,PC_C,GOLD,'＋ C',pc_c(PC_C)],[PC_C,PC_C-PC_S,GREEN,'− S',K.MINUS+pc_c(PC_S)],[PC_C-PC_S,PC_P,BLUE,'＋ K × e^(−rT)','+'+pc_c(PC_KD)],[0,PC_P,TEAL,'P',pc_c(PC_P)]];
  rr(40,92,700,540,14,{fill:'rgba(8,16,30,.95)',stroke:'rgba(147,160,181,.28)',lw:1.5});
  line(60,Z,720,Z,'rgba(200,210,225,.55)',1.6);txt('0',64,Z-14,14,DIM,{al:'left'});
  steps.forEach((s,i)=>{const a=seg(u,.6+i*1.5,1.4+i*1.5),g=ease(seg(u,.6+i*1.5,1.6+i*1.5)),cx=X0+i*(CW+GAP)+CW/2+10;
    const y0=vy(s[0]),y1=y0+(vy(s[1])-y0)*g,top=Math.min(y0,y1),hh=Math.max(Math.abs(y1-y0),2);
    rr(cx-CW/2,top,CW,hh,3,{fill:mix(s[2],'#08101e',.62),stroke:s[2],lw:2.5,a});
    txt(s[3],cx,s[1]<s[0]?Math.max(y0,y1)+(i===1?-110:26):top-52,i===2?15:20,INK,{w:700,a:a*g});
    K.mtxt(s[4],cx,s[1]<s[0]?Math.max(y0,y1)+(i===1?-82:50):top-26,20,s[2],{w:700,a:a*g});
    if(i<3)line(cx+CW/2,vy(s[1]),cx+CW/2+GAP,vy(s[1]),DIM,1.5,{dash:[4,4],a:a*g})});
  txt('0 から、足して引いて、P になる',390,616,17,DIM,{a:seg(u,6,6.8)});
  K.mtxt('P ＝ C − S ＋ K × e^(−rT)',990,150,24,INK,{a:seg(u,.4,1.2)});
  K.mtxt('＝ '+pc_c(PC_C,0)+' − '+pc_c(PC_S,0)+' ＋ '+pc_c(PC_KD),990,215,26,INK,{a:seg(u,5,5.8)});
  K.num(990,330,PC_P,{fmt:v=>pc_c(v,2),label:'プットの値段 P',col:TEAL,size:68,a:seg(u,6.6,7.4)});
  K.burst(990,330,seg(u,6.8,7.6),TEAL,{r0:70,r:34});
  K.mtxt('1 枚あたり '+pc_c(PC_P*PC_MULT,0)+' 円',990,400,20,GOLD,{a:seg(u,8,8.8)});
  const ck=seg(u,9.6,10.4);
  K.mtxt('C − P ＝ '+pc_c(PC_C,0)+' − '+pc_c(PC_P)+' ＝ '+pc_c(PC_C-PC_P),990,470,20,INK,{a:ck});
  K.mtxt('S − K×e^(−rT) ＝ '+pc_c(PC_S,0)+' − '+pc_c(PC_KD)+' ＝ '+pc_c(PC_DIFF),990,512,20,INK,{a:seg(u,10.4,11.2)});
  check(1210,490,28,GREEN,seg(u,11.2,11.8));pill('検算：両辺が一致',990,572,GREEN,{size:19,a:seg(u,11.2,11.8)});
  const sp=seg(u,7.6,8.4)*(1-seg(u,9.4,10));
  if(sp>0){K.spot(X0+1*(CW+GAP)+CW/2+10+(CW+GAP)/2+10,Z+130,190,.6*sp);
    pill('S と K × e^(−rT) は、ほぼ打ち消し合う',390,572,GOLD,{size:19,a:sp})}
  pc_note()},'cool');
cap(.5,4.8,'式を、プットについて解きます。');
cap(5.2,9.8,'40 から 1,000 を引き、997.50 を足す。');
cap(10.2,13.8,'プットは 37.50。ほぼ打ち消し合います。');ev(1,'tick');ev(2.5,'tick');ev(4,'tick');ev(6.8,'ok');ev(11.4,'ding');

// ---------------------------------------------------------------- 9. 市場のプットがずれたとき
const PC_BAND=.75;
function pc_row(items,y,a,sz){const ws=items.map(s=>tw(s,sz,700)+26),gap=20,tot=ws.reduce((s,v)=>s+v,0)+gap*(items.length-1);let cx=640-tot/2;
  items.forEach((s,i)=>{pill(s,cx+ws[i]/2,y,i%2?TEAL:GOLD,{size:sz,a:a(i)});cx+=ws[i]+gap})}
scene(17,'市場のプットが、等式からずれたとき',TAG,(u,d,t)=>{K.bg('paper',t);
  const g=.5*ease(seg(u,1.5,3.5))+1.1*ease(seg(u,6,8))-1.1*ease(seg(u,8.8,10.6)),pm=PC_P+g;
  const cx=440,sx=v=>cx+v*200,ay=290,inb=Math.abs(g)<=PC_BAND+1e-9,ca=seg(u,.3,1);
  txt('市場のプット − パリティが示すプット（ポイント）',cx,92,19,INK,{w:700,a:ca});
  rr(sx(-PC_BAND),ay-62,PC_BAND*400,124,10,{fill:'rgba(183,156,242,.16)',stroke:PC_V,lw:1.5,a:ca,dash:[6,5]});
  txt('費用や値幅で説明できる範囲の例（説明用）',cx,ay-84,16,PC_V,{w:700,a:ca});
  line(sx(-1.6),ay,sx(1.6),ay,INK,2,{a:ca});
  for(let v=-1.5;v<=1.5;v+=.5){line(sx(v),ay,sx(v),ay+8,DIM,1.5,{a:ca});K.mtxt(v===0?'0':(v>0?'+':K.MINUS)+Math.abs(v).toFixed(1),sx(v),ay+28,14,DIM,{a:ca})}
  const bc=inb?TEAL:RED;if(Math.abs(g)>.005)rr(Math.min(sx(0),sx(g)),ay-20,Math.abs(g)*200,40,4,{fill:mix(bc,'#08101e',.45),stroke:bc,lw:2.5,a:ca,glow:bc,blur:10});
  circ(sx(g),ay,8,bc,{glow:bc,a:ca});
  txt('← 市場が低い',sx(-1.1),ay+66,16,DIM,{a:ca});txt('市場が高い →',sx(1.1),ay+66,16,DIM,{a:ca});
  // 2 つの今の費用
  const cb=seg(u,1.2,2);
  K.num(230,480,PC_TOT,{fmt:v=>pc_c(v,2),label:'A：コール ＋ 債券',col:GOLD,size:40,a:cb});
  K.num(650,480,pm+PC_S,{fmt:v=>pc_c(v,2),label:'B：市場のプット ＋ 原資産',col:TEAL,size:40,a:cb});
  txt(Math.abs(g)<.005?'＝':'≠',440,480,40,Math.abs(g)<.005?GREEN:RED,{w:900,a:cb});
  txt(Math.abs(g)<.005?'同じ価値のものは、同じ値段':'同じ満期の価値なのに、今の費用がちがう',440,540,18,INK,{w:600,a:cb});
  // 右の操作盤
  const sa=seg(u,1,1.8);
  K.slider(900,150,320,(pm-36)/4,'市場のプット（架空）',{val:pc_c(pm,2),col:TEAL,a:sa});
  K.num(1060,290,g,{fmt:v=>K.signed(v,2,''),label:'差（市場 − パリティ）',col:bc,size:52,a:sa});
  K.mtxt('＝ '+pc_c(Math.abs(g)*PC_MULT,0)+' 円（1 枚あたり）',1060,350,19,GOLD,{a:sa});
  K.num(1060,440,PC_P,{fmt:v=>pc_c(v,2),label:'パリティが示すプット',col:INK,size:34,a:sa});
  txt(inb?'範囲の中：費用や値幅で説明できる大きさ':'範囲の外：金利と配当の入力、データを確かめる',1060,500,16,bc,{a:sa,w:700});
  txt('差があっても、取引で差額が',1060,548,16,GOLD2,{a:seg(u,12.4,13.2)});txt('手元に残るとは限らない',1060,572,16,GOLD2,{a:seg(u,12.4,13.2)});
  txt('ずれの原因の候補',640,590,17,DIM,{w:700,a:seg(u,9.4,10)});
  pc_row(['買値と売値の差・費用','配当の予想','売買の制約','借りる・貸す金利の差','行使の型'],636,i=>seg(u,10+i*.8,10.6+i*.8),17);
  pc_note()},'cool');
cap(.5,5.4,'市場のプットが、等式の値から少しずれた。');
cap(5.8,11,'ずれの原因は、費用、配当、売買の制約、金利、行使の型。');
cap(11.4,16.6,'裁定の考え方は、値段が等式の近くにある理由の説明です。');ev(2.4,'tick');ev(6.8,'no');ev(10,'tick');ev(13.2,'tick');

// ---------------------------------------------------------------- 10. 配当があると
scene(14,'配当があると、S が小さくなる',TAG,(u,d,t)=>{K.bg('paper',t);
  const D=PC_D*ease(seg(u,2,5))-PC_D*ease(seg(u,9,11.5)),yA=190,yB=350,h=58;
  const B=pc_bars({sc:6,xe:1000,yA,yB,h,D,a:1,al:[seg(u,.3,.9),seg(u,.3,.9),seg(u,.3,.9),seg(u,.3,.9)]});
  txt('A：コールの買い ＋ 債券',70,yA-30,18,GOLD,{al:'left',w:700,a:seg(u,.3,.9)});
  txt('B：プットの買い ＋ 原資産',70,yB-30,18,TEAL,{al:'left',w:700,a:seg(u,.3,.9)});
  K.slider(60,112,420,D/PC_D,'配当の現在価値 D（説明用）',{val:pc_c(D,2),col:GOLD,a:seg(u,1.2,2)});
  if(D>.05){const x1=B.X(PC_S-D),x2=B.X(PC_S),cy=yB-44,ca=seg(D,.05,1);
    rr(x1,cy,x2-x1,26,3,{fill:mix(GOLD,'#08101e',.6),stroke:GOLD,lw:2,a:ca,glow:GOLD,blur:8});
    line(x1,cy+26,x1,yB,GOLD,1.5,{dash:[3,4],a:ca});line(x2,cy+26,x2,yB,GOLD,1.5,{dash:[3,4],a:ca});
    txt('配当 D：原資産を持つ B だけが受け取る',x2+14,cy+13,17,GOLD,{al:'left',w:700,a:ca})}
  K.num(300,530,PC_S-D,{fmt:v=>pc_c(v,2),label:'S の代わりに使う値  S − D',col:GREEN,size:42,a:seg(u,1.4,2.2)});
  K.num(800,530,PC_P+D,{fmt:v=>pc_c(v,2),label:'パリティが示すプット P',col:TEAL,size:42,a:seg(u,1.4,2.2)});
  K.mtxt('C − P ＝ (S − D) − K × e^(−rT)',640,615,24,PC_V,{a:seg(u,5.4,6.2)});
  pill('この作品の例は、配当なし（D ＝ 0）',640,660,PC_V,{size:18,a:seg(u,11.6,12.4)});
  pc_note()},'cool');
cap(.5,5.6,'原資産を持つと、配当を受け取れる。');
cap(6,10.4,'オプションを持つだけでは、受け取れません。');
cap(10.8,13.6,'S から、配当ぶんを引きます。');ev(.8,'tick');ev(3,'tick');ev(6.4,'ok');ev(11,'down');

// ---------------------------------------------------------------- 11. 実務の目：建玉の関係
scene(15,'実務の目：建玉の関係を、パリティで読む',TAG,(u,d,t)=>{K.bg('desk',t,{ground:false});
  const P=K.plot(40,70,720,540,{xr:[900,1100],yr:[-320,320],xt:[900,950,1000,1050,1100],yt:[-300,-150,0,150,300],fx:v=>pc_c(v,0),fy:v=>K.fmt(v),xl:'満期の指数 S_T',yl:'満期の受け取り額（ポイント）',zero:true});
  const q=3,L0=[{type:'call',side:1,strike:PC_K,qty:q}],L1=L0.concat([{type:'put',side:-1,strike:PC_K,qty:q}]),L2=L1.concat([{type:'under',side:-1,strike:PC_K,qty:q}]);
  const w1=ease(seg(u,3.6,6)),w2=ease(seg(u,8.4,11));
  const f=S=>{const a=K.payoffAt(L0,S),b=K.payoffAt(L1,S),c=K.payoffAt(L2,S);return a+(b-a)*w1+(c-b)*w2};
  const col=w2>.5?GREEN:w1>.02?PC_V:GOLD,lc=w2>0?mix(PC_V,GREEN,w2):mix(GOLD,PC_V,w1);
  K.fn(P,f,{k:ease(seg(u,.6,2.4)),col:lc,lw:4});
  const rows=[['コール  買い  ×'+q,GOLD,seg(u,.8,1.6)],['プット  売り  ×'+q,TEAL,seg(u,3.4,4.2)],['原資産（先物など）  売り  ×'+q,GREEN,seg(u,8.2,9)]];
  txt('建玉（説明用の数）',990,100,19,INK,{w:700,a:seg(u,.4,1)});
  rows.forEach((r,i)=>{const yy=160+i*74;rr(790,yy-28,420,56,12,{fill:'rgba(8,16,30,.94)',stroke:r[1],lw:2.5,a:r[2]});rr(790,yy-28,10,56,5,{fill:r[1],a:r[2]});txt(r[0],818,yy+1,20,INK,{al:'left',w:700,a:r[2]})});
  const cu=seg(u,1.6,2.2),S=PC_K+55*Math.sin((u-1.6)*.95)*(1-seg(u,12.6,14.4));
  if(cu>0){K.vline(P,S,{col:PC_V,a:cu});K.dot(P,S,f(S),{col:PC_V,r:7,pulse:t,a:cu})}
  K.mtxt('S_T ＝ '+pc_c(S,0),990,400,22,PC_V,{a:cu});
  K.num(990,480,f(S),{fmt:v=>K.signed(v,0,''),label:'いまの満期の受け取り額（合計）',col:col,size:50,a:cu});
  pill('傾きが消える：満期の損益は指数によらない',990,566,GREEN,{size:19,a:seg(u,11.4,12.2)});
  txt('代金と建値は省いた、満期の形',60,700,14,DIM,{al:'left',a:seg(u,.6,1.2)});
  pc_note()},'cool');
cap(.5,5,'建玉の関係も、パリティで読めます。');
cap(5.4,10,'コール買いとプット売りは、原資産を K で買う形。');
cap(10.4,14.6,'原資産を反対に売れば、満期の損益は指数によらない。');ev(.8,'tick');ev(3.8,'tick');ev(8.4,'tick');ev(11.6,'ok');

// ---------------------------------------------------------------- 12. 落とし穴
scene(16,'落とし穴：同じ値段ではない、K は割り引く、組を合わせる',TAG,(u,d,t)=>{K.bg('desk',t,{ground:false});
  const cx=[220,640,1060];
  // ① 指数と K が同じでも、C ≠ P
  const a1=seg(u,.3,.9),g1=ease(seg(u,.8,2.4));
  txt('① 値段は等しくない',cx[0],104,22,PC_V,{w:800,a:a1});txt('指数が K と同じ（S ＝ K ＝ 1,000）でも',cx[0],136,16,DIM,{a:a1});
  const sc=5,by=470;
  rr(cx[0]-100,by-PC_C*sc*g1,80,PC_C*sc*g1,4,{fill:mix(GOLD,'#08101e',.62),stroke:GOLD,lw:2.5,a:a1});
  rr(cx[0]+20,by-PC_P*sc*g1,80,PC_P*sc*g1,4,{fill:mix(TEAL,'#08101e',.62),stroke:TEAL,lw:2.5,a:a1});
  line(cx[0]-130,by,cx[0]+130,by,INK,2,{a:a1});
  K.mtxt('C '+pc_c(PC_C),cx[0]-60,by-PC_C*sc*g1-20,19,GOLD,{a:a1*g1});K.mtxt('P '+pc_c(PC_P),cx[0]+60,by-PC_P*sc*g1-20,19,TEAL,{a:a1*g1});
  const b1=seg(u,2.8,3.6);
  txt('差 '+pc_c(PC_DIFF)+'  ＝ S − K × e^(−rT)',cx[0],510,19,PC_V,{w:700,a:b1});
  // ② K をそのまま使うと
  const a2=seg(u,5.6,6.2);
  txt('② K は、割り引いて使う',cx[1],104,22,PC_V,{w:800,a:a2});txt('そのまま使うと、金利があるとき値がずれる',cx[1],136,16,DIM,{a:a2});
  const r1=seg(u,6.4,7.2),r2=seg(u,8.2,9);
  K.mtxt('P ＝ '+pc_c(PC_C,0)+' − '+pc_c(PC_S,0)+' ＋ '+pc_c(PC_K,0),cx[1],240,21,DIM,{a:r1});K.mtxt('＝ '+pc_c(PC_C-PC_S+PC_K),cx[1],280,26,RED,{a:r1});K.cross(cx[1]+150,262,22,RED,r1);
  K.mtxt('P ＝ '+pc_c(PC_C,0)+' − '+pc_c(PC_S,0)+' ＋ '+pc_c(PC_KD),cx[1],380,21,INK,{a:r2});K.mtxt('＝ '+pc_c(PC_P),cx[1],420,26,GREEN,{a:r2});check(cx[1]+150,402,22,GREEN,r2);
  txt('ずれは '+pc_c(PC_C-PC_S+PC_K-PC_P),cx[1],490,19,RED,{w:700,a:seg(u,9.2,10)});
  // ③ 組を合わせる
  const a3=seg(u,10.4,11);
  txt('③ 同じ K・同じ満期だけ',cx[2],104,22,PC_V,{w:800,a:a3});txt('ちがう組の間では、成り立たない',cx[2],136,16,DIM,{a:a3});
  const tk=(yy,s1,s2,aa)=>{rr(cx[2]-170,yy,150,62,10,{fill:'rgba(8,16,30,.94)',stroke:GOLD,lw:2.5,a:aa});txt(s1[0],cx[2]-95,yy+22,17,GOLD,{w:700,a:aa});txt(s1[1],cx[2]-95,yy+45,15,INK,{a:aa});
    rr(cx[2]+20,yy,150,62,10,{fill:'rgba(8,16,30,.94)',stroke:TEAL,lw:2.5,a:aa});txt(s2[0],cx[2]+95,yy+22,17,TEAL,{w:700,a:aa});txt(s2[1],cx[2]+95,yy+45,15,INK,{a:aa});
    line(cx[2]-20,yy+31,cx[2]+20,yy+31,RED,3,{dash:[5,5],a:aa});K.cross(cx[2],yy+31,16,RED,aa)};
  tk(240,['コール','K 1,000'],['プット','K 1,050'],seg(u,11.4,12.2));
  tk(360,['コール','満期 0.25 年'],['プット','満期 0.5 年'],seg(u,12.6,13.4));
  txt('等式は、そのままでは使えない',cx[2],470,18,RED,{w:700,a:seg(u,13.2,14)});
  pill('パリティは、価格の関係を読む道具。取引の勧めではない',640,630,PC_V,{size:19,a:seg(u,14,14.8)});
  pc_note()},'tense');
cap(.5,5.6,'指数が K と同じでも、値段は等しくない。');
cap(6,10.8,'K は割り引いて使う。そのままだと 2.50 ずれる。');
cap(11.2,15.6,'ちがう K やちがう満期には、成り立ちません。');ev(1.6,'tick');ev(6.8,'no');ev(8.6,'ok');ev(11.6,'no');ev(13,'no');

// ---------------------------------------------------------------- 13. まとめ
scene(12,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});
  K.recap(u,['コール買い ＋ プット売り ＝ K で買う形','2 つの組み合わせは、満期の価値が同じ','だから今の費用も同じ。K は割り引く','ずれたら、費用・配当・制約・金利・型を疑う'],{col:PC_V,step:1.5})},'bright');
cap(.5,5.6,'満期の価値が同じなら、今の値段も同じ。');
cap(6,11.4,'K は割り引く。ずれたら、原因を順に疑います。');ev(.8,'tick');ev(2.3,'tick');ev(3.8,'tick');ev(5.3,'ok');

// ---------------------------------------------------------------- 14. しめ
scene(14,'',TAG,(u,d,t)=>{endcard(u,t,'満期の価値が同じなら、今の値段も同じ。','しくみの説明であり、投資の助言ではありません');
  txt('数字はすべて架空の例です',640,440,20,DIM,{a:seg(u,2.4,3.2)})},'bright');
cap(.8,7,'等式で、コールとプットは結ばれています。');ev(2,'big');
