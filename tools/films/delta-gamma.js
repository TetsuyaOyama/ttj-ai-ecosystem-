// デルタとガンマ — 値段の傾きと、傾きの変わり方（指数オプション 第 14 章）
// 筋：架空の指数 X のコール 1 枚（S ＝ K ＝ 1,000、残り 0.25 年、σ ＝ 20％、r ＝ 1％）を最後まで追う。
//   値段の曲線と接線（デルタ）→ 指数を動かす → デルタの傾き（ガンマ）→ 3 通りの見積もり
//   → 売り手の側 → 残り日数 → コールとプット・買いと売り → 建玉のデルタ → 差分で検算 → 落とし穴
const TAG=['DELTA · GAMMA','#B79CF2'];
const DG_V='#B79CF2';

// ---------------------------------------------------------------- 前提（画面の数字はすべてここから計算する）
const DG_S0=1000,DG_K=1000;             // 原資産の値段 S、権利行使価格 K（ポイント）
const DG_R=.01,DG_VOL=.2;               // 金利 r（年 1％・連続複利）、ボラティリティ σ（年 20％）
const DG_D0=91.25,DG_T0=DG_D0/365;      // 残り日数、残り年（0.25）
const DG_DE=7.3;                        // 比べる短い残り日数
const DG_M=1000;                        // 乗数（1 ポイント ＝ 1,000 円）
const dg_o=(S,T,ty)=>K.bs(S,DG_K,T==null?DG_T0:T,DG_R,DG_VOL,ty||'call');
const dg_c=S=>dg_o(S).price,dg_dl=S=>dg_o(S).delta,dg_gm=S=>dg_o(S).gamma;
const DG_B=dg_o(DG_S0),DG_C0=DG_B.price,DG_D=DG_B.delta,DG_G=DG_B.gamma;
const DG_PAY=S=>Math.max(S-DG_K,0);
const dg_ex=dS=>dg_c(DG_S0+dS)-DG_C0;                       // 厳密（計算し直した）価格の変化
const dg_ta=dS=>DG_D*dS;                                    // デルタだけの近似
const dg_tg=dS=>DG_D*dS+.5*DG_G*dS*dS;                      // デルタとガンマの近似
const dg_r2=v=>Math.round(v*100)/100;
const dg_n=(v,d)=>{const s=Math.abs(v).toFixed(d);return(v<0&&+s>0?K.MINUS:'')+s};
const dg_k=(v,d)=>{d=d==null?0:d;const s=Math.abs(v).toFixed(d),p=s.split('.');p[0]=p[0].replace(/\B(?=(\d{3})+(?!\d))/g,',');return(v<0&&+s>0?K.MINUS:'')+p.join('.')};
const dg_s=(v,d)=>K.signed(v,d==null?2:d,'');
const dg_d2=d=>{const s=d.toFixed(2);return s.replace(/0$/,'')};  // 91.25 / 7.3
const dg_note=a=>txt('説明用の例（架空の指数 X・乗数 1,000 円）',1240,700,14,DIM,{al:'right',a:a==null?1:a});
const dg_xt=[850,900,950,1000,1050,1100,1150];

// ============================================================ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('grid',t);
  const P=K.plot(160,330,960,300,{xr:[850,1150],yr:[0,160],xt:[],yt:[],grid:false,frame:false,a:seg(u,.2,.8)});
  K.fn(P,DG_PAY,{k:ease(seg(u,.3,1.5)),col:DIM,dash:[7,5],glow:false,lw:2.4});
  K.fn(P,dg_c,{k:ease(seg(u,.4,2.8)),col:GOLD});
  K.tangent(P,dg_c,DG_S0,{len:480,k:ease(seg(u,2.6,3.8)),col:TEAL});
  K.dot(P,DG_S0,DG_C0,{pulse:t,a:seg(u,2.2,2.8)});
  title('デルタとガンマ','値段の傾きと、傾きの変わり方',seg(u,.4,1.4),{y:190,size:62,k:'指数オプション',kc:DG_V})},'cool');
cap(.6,5.6,'オプションの値段の、傾きと、傾きの変わり方。');ev(.5,'ping');ev(2.8,'tick');ev(3.6,'whoosh');

// ============================================================ 2. つかみ
scene(12,'1 ポイント動くと、いくら動くか',TAG,(u,d,t)=>{K.bg('grid',t);
  K.qa(u,['指数が 1 ポイント動くと、','オプションの値段は、何ポイント動くか'],{sub:'しかも、その「動きやすさ」は、いつも同じではない',col:DG_V});
  const items=[['デルタ','値段の傾き',TEAL],['ガンマ','傾きの変わり方',GREEN],['見積もり','どこまで通じるか',GOLD]];
  items.forEach((it,i)=>{const a=seg(u,6.8+i*1.2,7.5+i*1.2),px=230+i*410;
    pill(it[0],px,590,it[2],{size:22,a});txt(it[1],px,632,18,INK,{a})})},'cool');
cap(.5,6,'指数が 1 ポイント動くと、値段はどれだけ動くか。');
cap(6.4,9.6,'しかも、その動きやすさは変わります。');
cap(9.8,11.9,'傾きと、傾きの変わり方。');ev(.5,'ping');ev(7,'tick');ev(8.2,'tick');ev(9.4,'tick');

// ============================================================ 3. 例の前提
scene(14,'最後まで追う、コール 1 枚',TAG,(u,d,t)=>{K.bg('paper',t);
  pill('説明用の例：架空の指数 X',640,52,DG_V,{size:20,a:seg(u,.2,.8)});
  const P=K.plot(40,92,600,520,{xr:[850,1150],yr:[0,160],xt:[850,950,1050,1150],yt:[0,40,80,120,160],fx:v=>dg_k(v),xl:'原資産の値段 S',yl:'コールの値段（ポイント）',a:seg(u,.6,1.2)});
  K.fn(P,DG_PAY,{k:ease(seg(u,1,2.4)),col:DIM,dash:[7,5],glow:false,lw:2.4});
  K.fn(P,dg_c,{k:ease(seg(u,1.4,3.4)),col:GOLD});
  K.vline(P,DG_K,{label:'権利行使価格',k:seg(u,2,3),col:DG_V});
  K.dot(P,DG_S0,DG_C0,{pulse:t,a:seg(u,3,3.6)});
  K.legend(P.x1-250,P.y1-80,[[DIM,'満期の値段',{dash:[7,5]}],[GOLD,'いまの値段（残り '+dg_d2(DG_D0)+' 日）']],{col:true,a:seg(u,3.4,4)});
  K.table(680,92,{cols:[{label:'条件',w:250},{label:'この例',w:330,al:'r'}],
    rows:[['原資産の値段 S',dg_k(DG_S0)+' ポイント'],['権利行使価格 K',dg_k(DG_K)+' ポイント'],['金利 r','年 '+(DG_R*100)+'％（連続複利）'],['残り','0.25 年（'+dg_d2(DG_D0)+' 日）'],['ボラティリティ σ','年 '+(DG_VOL*100)+'％'],['配当','なし'],['乗数','1 ポイント ＝ '+dg_k(DG_M)+' 円']],
    k:seg(u,3.6,8)*7,rowH:42,size:18,col:DG_V,hdrH:40,a:seg(u,3.4,4)});
  const a1=seg(u,8.8,9.6),a2=seg(u,10.2,11),a3=seg(u,11.6,12.4);
  K.num(770,560,DG_C0,{fmt:v=>v.toFixed(2),label:'コールの値段',col:GOLD,size:44,a:a1});
  K.num(960,560,DG_D,{fmt:v=>v.toFixed(3),label:'デルタ',col:TEAL,size:44,a:a2});
  K.num(1140,560,DG_G,{fmt:v=>v.toFixed(5),label:'ガンマ',col:GREEN,size:44,a:a3});
  dg_note(seg(u,.8,1.4))},'cool');
cap(.5,5.4,'最後まで追うのは、架空の指数 X のコール 1 枚。');
cap(5.8,9.6,'権利行使価格は 1,000。残りは 0.25 年。');
cap(10,13.6,'値段は 41.09。デルタとガンマも出せます。');ev(.6,'ping');ev(4.4,'tick');ev(9,'ok');ev(10.4,'tick');ev(11.8,'tick');

// ============================================================ 4. デルタ ＝ 接線の傾き
scene(15,'デルタ ＝ 値段の線の傾き',TAG,(u,d,t)=>{K.bg('grid',t);
  const P=K.plot(40,70,830,570,{xr:[850,1150],yr:[0,160],xt:dg_xt,yt:[0,40,80,120,160],fx:v=>dg_k(v),xl:'原資産の値段 S（ポイント）',yl:'コールの値段（ポイント）'});
  K.fn(P,DG_PAY,{k:ease(seg(u,.3,1.6)),col:DIM,dash:[7,5],glow:false,lw:2.4});
  K.fn(P,dg_c,{k:ease(seg(u,.6,2.4)),col:GOLD});
  K.tangent(P,dg_c,DG_S0,{len:560,col:TEAL,k:ease(seg(u,3,4.4))});
  const RUN=50,tv=DG_C0+DG_D*RUN,ts=seg(u,5.4,6.4),tg=seg(u,6.4,7.4);
  K.move(P,DG_S0,DG_S0+RUN,DG_C0,{col:INK,k:ts,label:'指数 +'+RUN});
  K.gap(P,DG_S0+RUN,DG_C0,tv,{col:GREEN,k:tg,label:dg_s(dg_ta(RUN))});
  K.dot(P,DG_S0,DG_C0,{pulse:t,a:seg(u,2.2,2.8),label:'いま '+DG_C0.toFixed(2),at:'l'});
  K.legend(P.x0+14,P.y0+12,[[DIM,'満期の値段',{dash:[7,5]}],[GOLD,'いまの値段の曲線'],[TEAL,'接線']],{col:true,a:seg(u,2.4,3)});
  const a1=seg(u,7.6,8.4),a2=seg(u,10.2,11);
  K.num(1075,150,DG_D,{fmt:v=>v.toFixed(3),label:'コールのデルタ（接線の傾き）',col:TEAL,size:60,a:a1});
  K.mtxt(dg_s(dg_ta(RUN))+' ÷ '+RUN+'  ＝  '+DG_D.toFixed(3),1075,214,20,INK,{a:a1});
  txt('指数が 1 ポイント上がると、値段は約 '+DG_D.toFixed(2),1075,258,17,DIM,{a:seg(u,8.4,9.2)});
  K.burst(1075,150,seg(u,7.8,8.6),TEAL,{r0:70,r:34});
  K.num(1075,380,Math.round(DG_D*DG_M),{fmt:v=>dg_k(v),unit:'円',label:'1 枚・1 ポイントあたり（乗数 1,000 円）',col:GOLD,size:50,a:a2});
  K.mtxt(DG_D.toFixed(3)+' × '+dg_k(DG_M)+' ≒ '+dg_k(Math.round(DG_D*DG_M)),1075,442,20,INK,{a:seg(u,10.8,11.6)});
  pill('デルタ ＝ 値段の変化 ÷ 指数の変化',1075,560,TEAL,{size:18,a:seg(u,12.4,13.2)});
  dg_note()},'cool');
cap(.5,5,'値段の曲線に、いまの点で接線を引きます。');
cap(5.4,10,'傾きが、デルタ。指数 1 で、値段は約 0.53。');
cap(10.4,14.8,'1 ポイント 1,000 円なら、約 530 円です。');ev(1.4,'tick');ev(3.4,'whoosh');ev(7.8,'ok');ev(10.4,'tick');

// ============================================================ 5. 指数を動かすと、傾きが変わる
scene(15,'指数を動かすと、傾きが変わる',TAG,(u,d,t)=>{K.bg('grid',t);
  const S=DG_S0-100*ease(seg(u,1.6,4.2))+200*ease(seg(u,5,9.6))-100*ease(seg(u,10.4,12.6));
  const A=K.plot(40,66,830,330,{xr:[850,1150],yr:[0,160],xt:dg_xt,yt:[0,80,160],fx:v=>dg_k(v),yl:'コールの値段'});
  const B=K.plot(40,410,830,250,{xr:[850,1150],yr:[0,1],xt:dg_xt,yt:[0,.5,1],fx:v=>dg_k(v),fy:v=>v.toFixed(1),xl:'原資産の値段 S',yl:'デルタ'});
  K.fn(A,DG_PAY,{k:ease(seg(u,.2,1)),col:DIM,dash:[7,5],glow:false,lw:2.2});
  K.fn(A,dg_c,{k:ease(seg(u,.2,1.4)),col:GOLD});
  K.fn(B,dg_dl,{k:ease(seg(u,.4,1.8)),col:TEAL});
  const sa=seg(u,.8,1.4),dl=dg_dl(S);
  K.tangent(A,dg_c,S,{len:340,col:TEAL,a:sa});
  K.dot(A,S,dg_c(S),{pulse:t,a:sa});
  K.vline(B,S,{col:DG_V,to:dl,solid:true,a:sa});
  K.dot(B,S,dl,{col:TEAL,r:7,pulse:t,a:sa});
  K.slider(930,126,290,(S-850)/300,'原資産の値段 S',{val:dg_k(Math.round(S)),col:DG_V,a:sa});
  K.num(1075,250,dl,{fmt:v=>v.toFixed(3),label:'コールのデルタ',col:TEAL,size:56,a:sa});
  K.num(1075,370,dg_c(S),{fmt:v=>v.toFixed(2),label:'コールの値段',col:GOLD,size:44,a:sa});
  const st=S<965?0:S>1035?2:1;
  pill(['権利行使価格より下：下げるほど 0 に近づく','権利行使価格のあたり：デルタは 0.5 前後','権利行使価格より上：上げるほど 1 に近づく'][st],1075,500,[BLUE,DG_V,GREEN][st],{size:17,a:sa});
  dg_note()},'cool');
cap(.5,4.9,'指数を下げると、接線は寝ていきます。');
cap(5.2,10.4,'上げるほど立ち、デルタは 1 に近づく。');
cap(10.8,14.8,'デルタは、0 から 1 への S 字です。');ev(2,'tick');ev(5.4,'tick');ev(9.6,'tick');ev(12.6,'ok');

// ============================================================ 6. ガンマ ＝ デルタの傾き
scene(15,'ガンマ ＝ デルタの線の傾き',TAG,(u,d,t)=>{K.bg('grid',t);
  const dSp=10,S=DG_S0-100*ease(seg(u,10.4,11.8))+200*ease(seg(u,12,14));
  const A=K.plot(40,66,830,330,{xr:[850,1150],yr:[0,1],xt:dg_xt,yt:[0,.5,1],fx:v=>dg_k(v),fy:v=>v.toFixed(1),yl:'デルタ'});
  const B=K.plot(40,410,830,250,{xr:[850,1150],yr:[0,.0045],xt:dg_xt,yt:[0,.002,.004],fx:v=>dg_k(v),fy:v=>v.toFixed(3),xl:'原資産の値段 S',yl:'ガンマ'});
  K.fn(A,dg_dl,{k:ease(seg(u,.3,1.6)),col:TEAL});
  K.fn(B,dg_gm,{k:ease(seg(u,1,2.8)),col:GREEN});
  const ph=seg(u,10,10.4);
  const SS=ph>0?S:DG_S0;
  K.vline(A,DG_K,{label:'権利行使価格',col:DG_V,k:seg(u,.6,1.4)});
  K.tangent(A,dg_dl,SS,{len:330,col:GREEN,k:ease(seg(u,2.6,3.8))});
  K.vline(B,SS,{col:DG_V,to:dg_gm(SS),solid:true,a:seg(u,2.4,3)});
  K.dot(B,SS,dg_gm(SS),{col:GREEN,r:7,pulse:t,a:seg(u,2.4,3)});
  const g1=seg(u,6,7)*(1-seg(u,9.6,10.2));
  if(g1>0){const d1=dg_dl(DG_S0+dSp),dd=DG_D+DG_G*dSp;
    K.vline(A,DG_S0+dSp,{col:INK,to:d1,solid:true,a:g1});
    K.gap(A,DG_S0+dSp,DG_D,dd,{col:GREEN,a:g1,label:'+'+(DG_G*dSp).toFixed(3)});
    K.dot(A,DG_S0+dSp,d1,{r:5,col:TEAL,a:g1});
    K.dot(A,DG_S0,DG_D,{r:5,col:TEAL,a:g1})}
  K.dot(A,SS,dg_dl(SS),{r:6,col:TEAL,pulse:t,a:seg(u,2.4,3)*(ph>0?1:1)});
  const a1=seg(u,4.2,5);
  K.num(1075,150,ph>0?dg_gm(S):DG_G,{fmt:v=>v.toFixed(5),label:'ガンマ（デルタの傾き）',col:GREEN,size:52,a:a1});
  txt('指数が 1 ポイント動いたときの、デルタの変化',1075,206,16,DIM,{a:a1});
  const b1=seg(u,6.4,7.2)*(1-seg(u,9.6,10.2)),b2=seg(u,7.6,8.4)*(1-seg(u,9.6,10.2)),b3=seg(u,8.8,9.6)*(1-seg(u,9.6,10.2));
  K.mtxt(DG_G.toFixed(5)+' × '+dSp+' ＝ '+(DG_G*dSp).toFixed(3),1075,300,19,INK,{a:b1});
  K.mtxt(DG_D.toFixed(3)+' ＋ '+(DG_G*dSp).toFixed(3)+' ≒ '+(DG_D+DG_G*dSp).toFixed(3),1075,356,19,INK,{a:b2});
  K.mtxt('計算し直すと '+dg_dl(DG_S0+dSp).toFixed(3),1075,412,19,TEAL,{a:b3});
  K.slider(930,300,290,(S-850)/300,'原資産の値段 S',{val:dg_k(Math.round(S)),col:DG_V,a:seg(u,10,10.6)});
  K.num(1075,420,dg_dl(S),{fmt:v=>v.toFixed(3),label:'デルタ',col:TEAL,size:44,a:seg(u,10.2,10.8)});
  pill('ガンマが大きいところ ＝ デルタが急に変わる',1075,540,GREEN,{size:17,a:seg(u,12.6,13.4)});
  dg_note()},'cool');
cap(.5,5.4,'デルタの線にも、傾きがあります。それがガンマ。');
cap(5.8,10.2,'指数が 10 動くと、デルタは約 0.04 増える。');
cap(10.6,14.8,'ガンマが大きいのは、権利行使価格のあたり。');ev(2.8,'tick');ev(6.4,'tick');ev(9,'ok');ev(11.2,'tick');

// ============================================================ 7. 3 通りの見積もり
scene(16,'デルタだけ、デルタとガンマ、計算し直し',TAG,(u,d,t)=>{K.bg('grid',t);
  const dS=50*ease(seg(u,1.2,2.8))-100*ease(seg(u,3.8,5.6))+150*ease(seg(u,8,9.8))-50*ease(seg(u,12,13.4));
  const P=K.plot(40,70,830,570,{xr:[900,1100],yr:[-15,115],xt:[900,950,1000,1050,1100],yt:[0,25,50,75,100],fx:v=>dg_k(v),xl:'原資産の値段 S（ポイント）',yl:'コールの値段（ポイント）'});
  K.fn(P,dg_c,{k:ease(seg(u,.2,1.2)),col:GOLD});
  K.tangent(P,dg_c,DG_S0,{len:760,col:TEAL,k:ease(seg(u,.4,1.2))});
  const pa=seg(u,5.8,6.8);
  K.fn(P,S=>DG_C0+dg_tg(S-DG_S0),{k:1,col:GREEN,dash:[8,6],glow:false,lw:2.6,a:pa});
  const S=DG_S0+dS,ex=dg_c(S),ta=DG_C0+dg_ta(dS),tg=DG_C0+dg_tg(dS),sa=seg(u,1,1.6);
  K.vline(P,S,{col:DG_V,a:sa});
  K.dot(P,S,ex,{col:GOLD,r:6.5,a:sa});K.dot(P,S,ta,{col:TEAL,r:6.5,a:sa});K.dot(P,S,tg,{col:GREEN,r:5,a:sa*pa});
  const gap=dg_r2(dg_ex(dS))-dg_r2(dg_ta(dS));
  if(Math.abs(dS)>8)K.gap(P,S,ta,ex,{col:GOLD,label:'開き '+dg_s(gap)});
  K.legend(P.x0+14,P.y0+12,[[GOLD,'計算し直した値段'],[TEAL,'デルタだけ（接線）'],[GREEN,'デルタとガンマ',{dash:[8,6]}]],{col:true,a:seg(u,.8,1.4)});
  K.slider(930,126,290,(dS+100)/200,'指数の動き dS',{val:(Math.abs(dS)<.5?'':dS>0?'+':K.MINUS)+Math.abs(Math.round(dS)),col:DG_V,a:sa});
  K.num(1075,250,dg_ex(dS),{fmt:v=>dg_s(v),label:'計算し直した変化',col:GOLD,size:42,a:sa});
  K.num(1075,360,dg_ta(dS),{fmt:v=>dg_s(v),label:'デルタだけの近似',col:TEAL,size:42,a:sa});
  K.num(1075,470,dg_tg(dS),{fmt:v=>dg_s(v),label:'デルタとガンマの近似',col:GREEN,size:42,a:sa*pa});
  K.mtxt('デルタ × dS ＋ ½ × ガンマ × dS²',1075,540,17,GREEN,{a:pa});
  pill('曲線は、どちらの向きでも接線の上',1075,610,GOLD,{size:18,a:seg(u,13.8,14.6)});
  dg_note()},'cool');
cap(.5,5.4,'デルタだけで見積もると、大きな動きで外れる。');
cap(5.8,10.6,'ガンマの項を足すと、曲線に近づきます。');
cap(11,15.8,'曲線は、どちらの向きでも接線の上です。');ev(1.4,'tick');ev(4,'tick');ev(6.2,'up');ev(8.2,'tick');ev(14,'ok');

// ============================================================ 8. 売り手の側
scene(14,'売り手の側から見ると',TAG,(u,d,t)=>{K.bg('grid',t);
  const fl=ease(seg(u,5,8)),sg=1-2*fl,DS=50;
  const P=K.plot(40,70,830,570,{xr:[-100,100],yr:[-90,90],xt:[-100,-50,0,50,100],yt:[-80,-40,0,40,80],fx:v=>dg_s(v,0).replace('±',''),fy:v=>K.fmt(v),xl:'指数の動き dS（ポイント）',yl:'評価の変化（ポイント）',zero:true});
  K.fn(P,v=>sg*dg_ex(v),{k:ease(seg(u,.3,1.8)),col:GOLD});
  K.fn(P,v=>sg*dg_ta(v),{k:ease(seg(u,.3,1.8)),col:TEAL});
  const sa=seg(u,2.2,2.8),ex=sg*dg_ex(DS),ta=sg*dg_ta(DS);
  K.vline(P,DS,{col:DG_V,a:sa});
  K.dot(P,DS,ex,{col:GOLD,r:6.5,a:sa});K.dot(P,DS,ta,{col:TEAL,r:6.5,a:sa});
  const gp=(ex>ta?1:-1)*Math.abs(dg_r2(dg_ex(DS))-dg_r2(dg_ta(DS)));
  K.gap(P,DS,ta,ex,{col:fl>.5?RED:GREEN,label:'開き '+dg_s(sg*Math.abs(gp)*(1)),a:sa});
  const buy=1-seg(u,6,6.8),sell=seg(u,6,6.8);
  txt('コールの買い手',P.X(-95),P.y0+22,20,GREEN,{al:'left',w:800,a:buy});
  txt('コールの売り手',P.X(-95),P.y0+22,20,RED,{al:'left',w:800,a:sell});
  K.legend(P.x0+14,P.y0+54,[[GOLD,'計算し直した変化'],[TEAL,'デルタだけの近似']],{col:true,a:seg(u,1,1.6)});
  const na=seg(u,2.4,3);
  K.num(1075,150,sg*dg_ex(DS),{fmt:v=>dg_s(v),label:'計算し直した変化（dS ＝ +'+DS+'）',col:GOLD,size:42,a:na});
  K.num(1075,260,sg*dg_ta(DS),{fmt:v=>dg_s(v),label:'デルタだけの近似',col:TEAL,size:42,a:na});
  const gv=dg_r2(sg*dg_ex(DS))-dg_r2(sg*dg_ta(DS));
  K.num(1075,370,gv,{fmt:v=>dg_s(v),label:'ずれ',col:fl>.5?RED:GREEN,size:42,a:na});
  pill('買い：ガンマは ＋',1075,470,GREEN,{size:19,a:buy*na});
  pill('売り：ガンマは −',1075,470,RED,{size:19,a:sell});
  txt('同じ大きさの、評価の損失の上乗せ',1075,520,18,RED,{a:seg(u,9.6,10.4)});
  txt('コールの売りの損失は、限定されない',1075,556,18,RED,{a:seg(u,11,11.8)});
  dg_note()},'tense');
cap(.5,4.8,'買い手の側では、曲線が接線の上にあります。');
cap(5.2,9.6,'売り手では上下が逆。接線の下になります。');
cap(10,13.8,'損失が、デルタだけの見積もりより大きい。');ev(2.4,'tick');ev(5.2,'whoosh');ev(8.2,'no');ev(11.2,'no');

// ============================================================ 9. 残り日数
scene(16,'満期が近づくと',TAG,(u,d,t)=>{K.bg('grid',t);
  const days=DG_D0*Math.pow(DG_DE/DG_D0,ease(seg(u,2.6,9.6))),Tn=days/365;
  const A=K.plot(40,66,830,330,{xr:[850,1150],yr:[0,1],xt:dg_xt,yt:[0,.5,1],fx:v=>dg_k(v),fy:v=>v.toFixed(1),yl:'デルタ'});
  const B=K.plot(40,410,830,250,{xr:[850,1150],yr:[0,.016],xt:dg_xt,yt:[0,.005,.01,.015],fx:v=>dg_k(v),fy:v=>v.toFixed(3),xl:'原資産の値段 S',yl:'ガンマ'});
  const dlf=S=>dg_o(S,Tn).delta,gmf=S=>dg_o(S,Tn).gamma;
  K.fn(A,dg_dl,{k:ease(seg(u,.3,1.4)),col:TEAL,a:.38,dash:[6,5],glow:false,lw:2});
  K.fn(B,dg_gm,{k:ease(seg(u,.3,1.4)),col:GREEN,a:.38,dash:[6,5],glow:false,lw:2});
  K.fn(A,dlf,{k:ease(seg(u,.4,1.8)),col:TEAL});
  K.fn(B,gmf,{k:ease(seg(u,.4,1.8)),col:GREEN});
  K.vline(A,DG_K,{label:'権利行使価格',col:DG_V,k:seg(u,.6,1.4)});
  const sa=seg(u,1.6,2.2);
  K.vline(B,DG_S0,{col:DG_V,a:sa});
  K.dot(A,DG_S0,dlf(DG_S0),{col:TEAL,r:6.5,a:sa});K.dot(B,DG_S0,gmf(DG_S0),{col:GREEN,r:6.5,a:sa});
  K.legend(B.x0+14,B.y0+8,[[DIM,'残り '+dg_d2(DG_D0)+' 日（うすい線）',{dash:[6,5]}]],{a:seg(u,1.8,2.4)});
  K.slider(930,126,290,1-days/DG_D0,'残り日数が減る →',{val:dg_d2(Math.round(days*100)/100)+' 日',col:DG_V,a:sa});
  txt('指数 ＝ 権利行使価格（ATM）のとき',1075,210,17,DIM,{a:sa});
  K.num(1075,290,dlf(DG_S0),{fmt:v=>v.toFixed(3),label:'デルタ',col:TEAL,size:44,a:sa});
  K.num(1075,420,gmf(DG_S0),{fmt:v=>v.toFixed(5),label:'ガンマ',col:GREEN,size:50,a:sa});
  const hv=seg(u,9.8,10.6);
  K.stamp('高く、細く',B.X(1085),B.Y(.0095),GREEN,seg(u,9.8,10.6),{size:30});
  pill('デルタの S 字は、急になる',1075,540,TEAL,{size:18,a:seg(u,10.8,11.6)});
  pill('ガンマの山は、高く細くなる',1075,590,GREEN,{size:18,a:seg(u,11.8,12.6)});
  dg_note()},'cool');
cap(.5,5,'残りの日数を短くしていきます。');
cap(5.4,10.6,'デルタの S 字は急に、ガンマの山は高く細くなる。');
cap(11,15.8,'ガンマは 0.00398 から 0.01410 へ。');ev(2.8,'tick');ev(9.8,'big');ev(11,'tick');ev(12,'tick');

// ============================================================ 10. コールとプット、買いと売り
scene(14,'コールとプット、買いと売り',TAG,(u,d,t)=>{K.bg('grid',t);
  const S=DG_S0-100*ease(seg(u,3.4,5.2))+200*ease(seg(u,5.6,8))-100*ease(seg(u,8.4,9.6));
  const P=K.plot(40,70,640,520,{xr:[850,1150],yr:[-1.1,1.1],xt:[850,950,1050,1150],yt:[-1,-.5,0,.5,1],fx:v=>dg_k(v),fy:v=>K.fmt(v),xl:'原資産の値段 S（ポイント）',yl:'デルタ',zero:true});
  const cd=v=>dg_o(v,null,'call').delta,pd=v=>dg_o(v,null,'put').delta;
  K.fn(P,cd,{k:ease(seg(u,.3,1.8)),col:TEAL});
  K.fn(P,pd,{k:ease(seg(u,1.2,2.8)),col:BLUE,dash:[8,6]});
  const sa=seg(u,2.6,3.2);
  K.vline(P,S,{col:DG_V,a:sa});
  K.dot(P,S,cd(S),{col:TEAL,r:6.5,a:sa});K.dot(P,S,pd(S),{col:BLUE,r:6.5,a:sa});
  K.legend(P.x0+14,P.y0+12,[[TEAL,'コールのデルタ（0〜1）'],[BLUE,'プットのデルタ（−1〜0）',{dash:[8,6]}]],{col:true,a:seg(u,1.8,2.4)});
  K.num(840,330,cd(S),{fmt:v=>dg_n(v,3),label:'コール',col:TEAL,size:46,a:sa});
  K.num(1090,330,pd(S),{fmt:v=>dg_n(v,3),label:'プット',col:BLUE,size:46,a:sa});
  K.mtxt(dg_n(cd(S),3)+' − ('+dg_n(pd(S),3)+') ＝ '+(cd(S)-pd(S)).toFixed(3),965,400,20,INK,{a:seg(u,5,5.8)});
  txt('同じ権利行使価格・同じ満期なら、差はいつも 1',965,436,17,DIM,{a:seg(u,5.4,6.2)});
  const tb=seg(u,8.8,9.8);
  K.table(700,92,{cols:[{label:'建玉',w:100},{label:['コールの','デルタ'],w:140,al:'c'},{label:['プットの','デルタ'],w:140,al:'c'},{label:'ガンマ',w:120,al:'c'}],
    rows:[['買い',{s:'＋',col:GREEN},{s:K.MINUS,col:RED},{s:'＋',col:GREEN}],['売り',{s:K.MINUS,col:RED},{s:'＋',col:GREEN},{s:K.MINUS,col:RED}]],
    k:tb*2,rowH:50,size:22,hsize:16,hdrH:54,col:DG_V,a:tb});
  pill('ガンマは、コールとプットで同じ値',965,560,GREEN,{size:18,a:seg(u,11,11.8)});
  pill('符号は、価格の動く向きで読む',965,610,DG_V,{size:18,a:seg(u,12,12.8)});
  dg_note()},'cool');
cap(.5,5.2,'プットのデルタは、−1 から 0 のあいだ。');
cap(5.6,9.8,'同じ権利行使価格と満期なら、差は 1 になる。');
cap(10.2,13.8,'買いと売りでは、符号が逆になります。');ev(2,'tick');ev(5.6,'tick');ev(9,'tick');ev(11.2,'ok');

// ============================================================ 11. デルタを「原資産何単位ぶんか」として使う
const DG_NC=100,DG_FM=1000;                                        // コールの売り 100 枚、先物の乗数
const DG_OPT=S=>-DG_NC*dg_dl(S)*DG_M;                              // 建玉のデルタ（円／ポイント）
const DG_FUT=Math.round(-DG_OPT(DG_S0)/DG_FM);                     // 打ち消す先物の枚数（約 53）
scene(15,'デルタを、先物の枚数に直す',TAG,(u,d,t)=>{K.bg('desk',t,{ground:false});
  const S=DG_S0+10*ease(seg(u,8,9.4)),o=DG_OPT(S),fu=DG_FUT*DG_FM,net=o+fu,moved=S>DG_S0+.01;
  const X0=720,SC=.0072,Y=[190,320,450],BH=58;
  const tx=v=>X0+v*SC;
  const a0=seg(u,.2,.8);
  line(X0,130,X0,520,DIM,2,{a:a0});
  txt('0',X0,118,16,DIM,{a:a0});
  txt('← 指数が上がると、評価が減る',X0-14,545,16,RED,{al:'right',a:a0});txt('指数が上がると、評価が増える →',X0+14,545,16,GREEN,{al:'left',a:a0});
  txt('デルタ（円／ポイント）',1240,118,16,DIM,{al:'right',a:a0});
  const g1=ease(seg(u,1.2,3)),g2=ease(seg(u,4,5.6)),g3=seg(u,6.4,7.2);
  const r10=v=>moved?Math.round(v/10)*10:Math.round(v);
  // 行 1：コール売り 100 枚
  txt('コールを '+DG_NC+' 枚、売る',tx(o*g1),Y[0]-34,21,INK,{al:'left',w:800,a:g1>0?1:0});
  rr(tx(o*g1),Y[0],-o*g1*SC,BH,6,{fill:'rgba(240,117,106,.25)',stroke:RED,lw:2.5,a:g1>0?1:0});
  K.mtxt((moved?'約 ':'')+dg_k(r10(o)),tx(o*g1)+14,Y[0]+BH/2,24,RED,{al:'left',a:g1>.6?1:0});
  K.mtxt(DG_NC>0?K.MINUS+DG_NC+' × '+dg_dl(S).toFixed(5)+' × '+dg_k(DG_M)+' 円':'',tx(o)-0,Y[0]+BH+26,18,DIM,{al:'left',a:seg(u,2.6,3.4)});
  // 行 2：先物
  txt('指数先物を '+DG_FUT+' 枚、買う（1 枚 ＝ '+dg_k(DG_FM)+' 円／ポイント）',X0+14,Y[1]-34,21,INK,{al:'left',w:800,a:g2>0?1:0});
  rr(X0,Y[1],fu*g2*SC,BH,6,{fill:'rgba(143,211,166,.25)',stroke:GREEN,lw:2.5,a:g2>0?1:0});
  K.mtxt('＋'+dg_k(fu,0),X0+fu*g2*SC-14,Y[1]+BH/2,24,GREEN,{al:'right',a:g2>.6?1:0});
  // 行 3：合計
  const nw=Math.max(Math.abs(net)*SC,3);
  txt('合計',X0+(net<0?14:-14),Y[2]-34,21,INK,{al:net<0?'left':'right',w:800,a:g3});
  rr(net<0?X0-nw:X0,Y[2],nw,BH,4,{fill:'rgba(147,160,181,.3)',stroke:DG_V,lw:2.5,a:g3});
  K.mtxt('約 '+(net>0?'＋':'')+dg_k(r10(net)),X0+(net<0?-nw-14:nw+14),Y[2]+BH/2,24,DG_V,{al:net<0?'right':'left',a:g3});
  // つまみ
  const sa=seg(u,7.4,8);
  K.slider(60,640,380,(S-DG_S0)/20,'原資産の値段 S',{val:dg_k(Math.round(S)),col:DG_V,a:sa});
  txt('デルタが変わる（ガンマ）→ 差が出る',X0-30,585,19,GREEN,{al:'right',a:seg(u,9.6,10.4)});
  pill('先物を約 '+Math.round(Math.abs(DG_OPT(DG_S0+10)+fu)/DG_FM)+' 枚、足せば、差が 0 に近づく',900,638,GOLD,{size:18,a:seg(u,11.4,12.2)});
  txt('しくみの説明です。やり方を勧めるものではありません',60,692,14,DIM,{al:'left',a:seg(u,11.4,12.2)});
  dg_note()},'warm');
cap(.5,4.6,'建玉のデルタは、向き×枚数×デルタ×乗数。');
cap(5,9.6,'コール 100 枚の売りは、先物約 53 枚と逆向き。');
cap(10,14.8,'指数が動くと、デルタが変わり、差が出ます。');ev(1.4,'tick');ev(4.2,'tick');ev(6.6,'ok');ev(8.4,'tick');

// ============================================================ 12. 実務者の見方：差分で検算する
const DG_HS=[100,50,20,10,5,1];
const dg_chordD=(S,h)=>(dg_c(S+h)-dg_c(S-h))/(2*h);
const dg_chordG=(S,h)=>(dg_dl(S+h)-dg_dl(S-h))/(2*h);
scene(13,'実務の目：少し動かして、確かめる',TAG,(u,d,t)=>{K.bg('paper',t);
  const h=100*Math.pow(.01,ease(seg(u,1.6,8.4)));
  const P=K.plot(40,70,640,530,{xr:[900,1100],yr:[-15,115],xt:[900,950,1000,1050,1100],yt:[0,25,50,75,100],fx:v=>dg_k(v),xl:'原資産の値段 S',yl:'コールの値段（ポイント）'});
  K.fn(P,dg_c,{k:ease(seg(u,.2,1.2)),col:GOLD});
  K.tangent(P,dg_c,DG_S0,{len:640,col:TEAL,k:ease(seg(u,.4,1.2)),a:.55});
  const ca=seg(u,1.2,1.8),xa=DG_S0-h,xb=DG_S0+h,ya=dg_c(xa),yb=dg_c(xb);
  line(P.X(xa),P.Y(ya),P.X(xb),P.Y(yb),RED,3,{a:ca});
  K.dot(P,xa,ya,{col:RED,r:5.5,a:ca});K.dot(P,xb,yb,{col:RED,r:5.5,a:ca});
  K.dot(P,DG_S0,DG_C0,{pulse:t,a:ca});
  K.legend(P.x0+14,P.y0+12,[[TEAL,'式から出した接線'],[RED,'S−h と S＋h を結ぶ線']],{col:true,a:ca});
  const nrow=DG_HS.filter(v=>h<=v*1.02).length*(ca>0?1:0);
  const rows=DG_HS.map(v=>[String(v),dg_chordD(DG_S0,v).toFixed(4),dg_chordG(DG_S0,v).toFixed(5)]);
  K.table(720,92,{cols:[{label:'幅 h',w:90,al:'c'},{label:['価格の差分から','（デルタ）'],w:200,al:'r'},{label:['デルタの差分から','（ガンマ）'],w:230,al:'r'}],
    rows,k:nrow,rowH:44,hdrH:58,size:19,col:DG_V,mono:true,hl:nrow>0?[[nrow-1,-1,GOLD]]:[],a:seg(u,1.4,2)});
  const fa=seg(u,8.8,9.6);
  K.num(840,470,DG_D,{fmt:v=>v.toFixed(4),label:'式の値：デルタ',col:TEAL,size:44,a:fa});
  K.num(1090,470,DG_G,{fmt:v=>v.toFixed(5),label:'式の値：ガンマ',col:GREEN,size:44,a:fa});
  pill('差分が式に近ければ、実装の確認になる',965,570,GOLD,{size:18,a:seg(u,10.4,11.2)});
  txt('幅 h ＝ '+(h<10?h.toFixed(1):Math.round(h))+' ポイント',P.X(900)+20,P.Y(95),0,DIM,{a:0});
  K.slider(760,630,420,1-Math.log(h/100)/Math.log(.01)*1,'幅 h を縮める →',{val:(h<10?h.toFixed(1):String(Math.round(h)))+' ポイント',col:DG_V,a:ca});
  dg_note()},'cool');
cap(.5,4.8,'式の実装は、価格を少し動かして確かめます。');
cap(5.2,9.4,'幅を縮めるほど、差分は式の値に近づく。');
cap(9.8,12.9,'管理では、建玉全体を日々計算します。');ev(1.8,'tick');ev(4,'tick');ev(7,'tick');ev(9,'ok');

// ============================================================ 13. 落とし穴
scene(16,'落とし穴：確率ではない、比例でもない',TAG,(u,d,t)=>{K.bg('desk',t,{ground:false});
  const N1=DG_D,N2=K.ncdf(DG_B.d2),BH=70;
  // 左：デルタ ≠ 確率
  const lx=60,sc=500;
  txt('① デルタは、確率そのものではない',lx,100,24,GOLD,{al:'left',w:800,a:seg(u,.3,.9)});
  const b1=ease(seg(u,1,2.6)),b2=ease(seg(u,2.8,4.4)),ax=seg(u,.6,1.2);
  [0,.5,1].forEach(v=>{line(lx+v*sc,160,lx+v*sc,430,DIM,1.2,{dash:[3,6],a:ax*.7});K.mtxt(v===0?'0':v===1?'1':'0.5',lx+v*sc,446,14,DIM,{a:ax})});
  txt('デルタ  N(d1)',lx,170,21,INK,{al:'left',w:800,a:b1>0?1:0});
  rr(lx,190,N1*sc*b1,BH,6,{fill:'rgba(92,195,199,.25)',stroke:TEAL,lw:2.5,a:b1>0?1:0});
  K.mtxt(N1.toFixed(3),lx+N1*sc*b1+12,190+BH/2,28,TEAL,{al:'left',a:b1>.6?1:0});
  txt('N(d2)（満期に ITM になる確率の、モデルの中の目安）',lx,300,20,INK,{al:'left',w:800,a:b2>0?1:0});
  rr(lx,320,N2*sc*b2,BH,6,{fill:'rgba(127,168,245,.25)',stroke:BLUE,lw:2.5,a:b2>0?1:0});
  K.mtxt(N2.toFixed(3),lx+N2*sc*b2+12,320+BH/2,28,BLUE,{al:'left',a:b2>.6?1:0});
  pill('別の式から出る、別の量',lx+270,490,RED,{size:20,a:seg(u,5,5.8)});
  txt('どちらも、モデルの中の量。実際の確率ではない',lx,540,19,DIM,{al:'left',a:seg(u,5.6,6.4)});
  // 右：53 とは限らない
  const rx=690,rs=6.2;
  txt('② デルタ 0.530 でも、比例ではない',rx,100,24,GOLD,{al:'left',w:800,a:seg(u,7,7.6)});
  const DS=100,e=dg_ex(DS),ta=dg_ta(DS);
  txt('指数 +'+DS+' ポイントのときの、値段の変化（ポイント）',rx,150,18,INK,{al:'left',w:700,a:seg(u,7,7.6)});
  const c1=ease(seg(u,7.8,9.2)),c2=ease(seg(u,9.4,10.8));
  txt('デルタだけの近似',rx,196,21,INK,{al:'left',w:800,a:c1>0?1:0});
  rr(rx,216,ta*rs*c1,BH,6,{fill:'rgba(92,195,199,.25)',stroke:TEAL,lw:2.5,a:c1>0?1:0});
  K.mtxt(dg_s(ta),rx+ta*rs*c1+12,216+BH/2,28,TEAL,{al:'left',a:c1>.6?1:0});
  txt('計算し直した値',rx,326,21,INK,{al:'left',w:800,a:c2>0?1:0});
  rr(rx,346,e*rs*c2,BH,6,{fill:'rgba(217,184,74,.25)',stroke:GOLD,lw:2.5,a:c2>0?1:0});
  const gk=ease(seg(u,11,12));
  if(gk>0){rr(rx+ta*rs,346,(e-ta)*rs*gk,BH,0,{fill:'rgba(143,211,166,.45)',stroke:GREEN,lw:2.5});line(rx+ta*rs,206,rx+ta*rs,346+BH,TEAL,2,{dash:[5,5],a:gk})}
  K.mtxt(dg_s(e),rx+e*rs*c2+12,346+BH/2,28,GOLD,{al:'left',a:c2>.6?1:0});
  const gd=dg_r2(e)-dg_r2(ta);
  pill('ずれ '+dg_s(gd)+'（動く間に、デルタが変わる）',rx+250,490,GREEN,{size:19,a:seg(u,11.6,12.4)});
  pill('値はすべて、配当なし・ボラティリティ一定などの前提のもと',640,630,DG_V,{size:19,a:seg(u,13,13.8)});
  K.stamp('≠',lx+590,545,RED,seg(u,4.6,5.2),{size:46});
  dg_note()},'tense');
cap(.5,6.2,'デルタは、確率そのものではありません。');
cap(6.8,12.4,'0.53 の傾きでも、100 動いて 53 とは限らない。');
cap(12.8,15.8,'前提の外では、値は市場とずれます。');ev(2.4,'tick');ev(4.8,'no');ev(8,'tick');ev(11.2,'no');

// ============================================================ 14. まとめ
scene(12,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});
  K.recap(u,['デルタは、値段の曲線の接線の傾き','ガンマは、デルタの変わり方（デルタの傾き）','権利行使価格のそばで、満期が近いほど大きい','大きな動きでは、デルタだけの見積もりは外れる'],{col:DG_V,step:1.5})},'bright');
cap(.5,5.6,'傾きがデルタ。傾きの変わり方がガンマ。');
cap(6,11.4,'大きな動きでは、デルタだけだと外れます。');ev(.8,'tick');ev(2.3,'tick');ev(3.8,'tick');ev(5.3,'ok');

// ============================================================ 15. しめ
scene(14,'',TAG,(u,d,t)=>{endcard(u,t,'傾きと、傾きの変わり方を見る。','指数オプション：しくみの説明であり、投資の助言ではありません');
  txt('数字はすべて架空の例です',640,440,20,DIM,{a:seg(u,2.4,3.2)})},'bright');
cap(.8,7,'値段の傾きと、傾きの変わり方。');ev(2,'big');
