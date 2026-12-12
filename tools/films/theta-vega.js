// セータとベガ — 時間と、ゆれの大きさへの感じやすさ（指数オプション 第 15 章）
// 筋：架空の指数 X のコール 1 枚（S ＝ K ＝ 1,000、残り 0.25 年、σ ＝ 20％、r ＝ 1％）を最後まで追う。
//   時間で沈む値段の曲線 → 残り日数の線とセータ → セータの山 → σ で持ち上がる曲線 → ベガ → 金額と買い・売り
//   → 残りが短いとき → ガンマとの対 → 単位の確かめ → 落とし穴
const TAG=['THETA · VEGA','#B79CF2'];
const TV_V='#B79CF2';

// ---------------------------------------------------------------- 前提（画面の数字はすべてここから計算する）
const TV_S0=1000,TV_K=1000;             // 原資産の値段 S、権利行使価格 K（ポイント）
const TV_R=.01,TV_VOL=.2;               // 金利 r（年 1％・連続複利）、ボラティリティ σ（年 20％）
const TV_D0=91.25,TV_T0=TV_D0/365;      // 残り日数、残り年（0.25）
const TV_D1=36.5,TV_D2=7.3;             // 比べる残り日数（0.10 年、0.02 年）
const TV_M=1000;                        // 乗数（1 ポイント ＝ 1,000 円）
// 単位の換算：K.bs の theta は 1 年あたり → ÷365 で 1 日あたり。vega は σ の 1.00 あたり → ÷100 で 1％ポイントあたり
const tv_o=(S,D,vol,ty)=>K.bs(S,TV_K,(D==null?TV_D0:D)/365,TV_R,vol==null?TV_VOL:vol,ty||'call');
const tv_c=(S,D,vol)=>tv_o(S,D,vol).price;
const tv_th=(S,D,vol,ty)=>tv_o(S,D,vol,ty).theta/365;     // セータ（1 日あたり）
const tv_vg=(S,D,vol)=>tv_o(S,D,vol).vega/100;            // ベガ（1％ポイントあたり）
const TV_B=tv_o(TV_S0),TV_C0=TV_B.price,TV_TH=TV_B.theta/365,TV_VG=TV_B.vega/100,TV_GM=TV_B.gamma;
const TV_TH_ANN=TV_B.theta,TV_VG_RAW=TV_B.vega;           // 換算する前の値（年あたり、σ の 1.00 あたり）
const TV_THP=tv_th(TV_S0,null,null,'put');
const TV_B2=tv_o(TV_S0,TV_D2),TV_B1=tv_o(TV_S0,TV_D1);
const tv_day=D=>tv_c(TV_S0,D-1)-tv_c(TV_S0,D);             // 1 日短くなったときの、計算し直した価格の変化（負）
const TV_PAY=S=>Math.max(S-TV_K,0);
const tv_r2=v=>Math.round(v*100)/100;
const tv_r3=v=>Math.round(v*1000)/1000;
const tv_n=(v,d)=>{const s=Math.abs(v).toFixed(d);return(v<0&&+s>0?K.MINUS:'')+s};
const tv_k=(v,d)=>{d=d==null?0:d;const s=Math.abs(v).toFixed(d),p=s.split('.');p[0]=p[0].replace(/\B(?=(\d{3})+(?!\d))/g,',');return(v<0&&+s>0?K.MINUS:'')+p.join('.')};
const tv_s=(v,d)=>K.signed(v,d==null?2:d,'');
const tv_d2=d=>d.toFixed(2).replace(/0$/,'');              // 91.25 / 36.5 / 7.3
const tv_note=a=>txt('説明用の例（架空の指数 X・乗数 1,000 円）',1240,700,14,DIM,{al:'right',a:a==null?1:a});
const tv_xt=[850,900,950,1000,1050,1100,1150];
const tv_vp=x=>Math.round(x*10)/10;                        // σ（％）の表示用

// ============================================================ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('grid',t);
  const P=K.plot(160,330,960,300,{xr:[850,1150],yr:[0,160],xt:[],yt:[],grid:false,frame:false,a:seg(u,.2,.8)});
  K.fn(P,TV_PAY,{k:ease(seg(u,.3,1.5)),col:DIM,dash:[7,5],glow:false,lw:2.4});
  K.fn(P,S=>tv_c(S,TV_D0),{k:ease(seg(u,.4,1.8)),col:GOLD,a:.4,dash:[6,5],glow:false,lw:2});
  const D=TV_D0-(TV_D0-20)*ease(seg(u,2,4.6));
  K.fn(P,S=>tv_c(S,D),{k:ease(seg(u,.4,1.8)),col:GOLD});
  K.dot(P,TV_S0,tv_c(TV_S0,D),{pulse:t,a:seg(u,1.8,2.4)});
  title('セータとベガ','時間と、ゆれの大きさへの感じやすさ',seg(u,.4,1.4),{y:190,size:62,k:'指数オプション',kc:TV_V})},'cool');
cap(.6,5.6,'時間が過ぎると、値段はどうなるのか。');ev(.5,'ping');ev(2.2,'tick');ev(3.4,'whoosh');

// ============================================================ 2. つかみ
scene(12,'指数が動かなくても',TAG,(u,d,t)=>{K.bg('grid',t);
  K.qa(u,['指数が動かなくても、','オプションの値段は変わるか'],{sub:'日がたっても、ゆれの大きさが変わっても、値段は動く',col:TV_V});
  const items=[['セータ','時間が過ぎたときの変化',TEAL],['ベガ','ゆれの大きさが動いたときの変化',GOLD]];
  items.forEach((it,i)=>{const a=seg(u,6.8+i*1.4,7.5+i*1.4),px=340+i*600;
    pill(it[0],px,580,it[2],{size:24,a});txt(it[1],px,626,19,INK,{a})})},'cool');
cap(.5,5.6,'指数が同じでも、日がたつと、値段は変わります。');
cap(6,9.8,'時間の効きかたが、セータです。');
cap(10,11.9,'ゆれの効きかたが、ベガ。');ev(.5,'ping');ev(7,'tick');ev(8.4,'tick');

// ============================================================ 3. 例の前提
scene(14,'最後まで追う、コール 1 枚',TAG,(u,d,t)=>{K.bg('paper',t);
  pill('説明用の例：架空の指数 X',640,52,TV_V,{size:20,a:seg(u,.2,.8)});
  const P=K.plot(40,92,600,520,{xr:[850,1150],yr:[0,160],xt:[850,950,1050,1150],yt:[0,40,80,120,160],fx:v=>tv_k(v),xl:'原資産の値段 S',yl:'コールの値段（ポイント）',a:seg(u,.6,1.2)});
  K.fn(P,TV_PAY,{k:ease(seg(u,1,2.4)),col:DIM,dash:[7,5],glow:false,lw:2.4});
  K.fn(P,S=>tv_c(S),{k:ease(seg(u,1.4,3.4)),col:GOLD});
  K.vline(P,TV_K,{label:'権利行使価格',k:seg(u,2,3),col:TV_V});
  K.dot(P,TV_S0,TV_C0,{pulse:t,a:seg(u,3,3.6)});
  K.legend(P.x1-250,P.y1-80,[[DIM,'満期の値段',{dash:[7,5]}],[GOLD,'いまの値段（残り '+tv_d2(TV_D0)+' 日）']],{col:true,a:seg(u,3.4,4)});
  K.table(680,92,{cols:[{label:'条件',w:250},{label:'この例',w:330,al:'r'}],
    rows:[['原資産の値段 S',tv_k(TV_S0)+' ポイント'],['権利行使価格 K',tv_k(TV_K)+' ポイント'],['金利 r','年 '+(TV_R*100)+'％（連続複利）'],['残り','0.25 年（'+tv_d2(TV_D0)+' 日）'],['ボラティリティ σ','年 '+(TV_VOL*100)+'％'],['配当','なし'],['乗数','1 ポイント ＝ '+tv_k(TV_M)+' 円']],
    k:seg(u,3.6,8)*7,rowH:42,size:18,col:TV_V,hdrH:40,a:seg(u,3.4,4)});
  const a1=seg(u,8.8,9.6),a2=seg(u,10.2,11),a3=seg(u,11.6,12.4);
  K.num(770,560,TV_C0,{fmt:v=>v.toFixed(2),label:'コールの値段',col:GOLD,size:44,a:a1});
  K.num(960,560,TV_TH,{fmt:v=>tv_n(v,3),label:'セータ（1 日あたり）',col:TEAL,size:44,a:a2});
  K.num(1150,560,TV_VG,{fmt:v=>v.toFixed(2),label:'ベガ（1％ポイント）',col:GREEN,size:44,a:a3});
  tv_note(seg(u,.8,1.4))},'cool');
cap(.5,5.4,'最後まで追うのは、架空の指数 X のコール 1 枚。');
cap(5.8,9.6,'条件は右の表のとおり。残りは 0.25 年。');
cap(10,13.6,'値段 41.09。セータとベガも出せます。');ev(.6,'ping');ev(4.4,'tick');ev(9,'ok');ev(10.4,'tick');ev(11.8,'tick');

// ============================================================ 4. 時間で、曲線が沈む
scene(16,'指数はそのまま、値段だけが沈む',TAG,(u,d,t)=>{K.bg('grid',t);
  const a=ease(seg(u,2.2,5.6)),b=ease(seg(u,8.4,11.8));
  const D=TV_D0+(TV_D1-TV_D0)*a+(TV_D2-TV_D1)*b;
  const P=K.plot(40,70,830,570,{xr:[850,1150],yr:[0,160],xt:tv_xt,yt:[0,40,80,120,160],fx:v=>tv_k(v),xl:'原資産の値段 S（ポイント）',yl:'コールの値段（ポイント）'});
  K.fn(P,TV_PAY,{k:ease(seg(u,.3,1.6)),col:DIM,dash:[7,5],glow:false,lw:2.4});
  K.fn(P,S=>tv_c(S,TV_D0),{k:ease(seg(u,.5,2)),col:GOLD,a:.42,dash:[6,5],glow:false,lw:2});
  K.fn(P,S=>tv_c(S,D),{k:ease(seg(u,.6,2.2)),col:GOLD});
  const sa=seg(u,1.8,2.4),pr=tv_c(TV_S0,D);
  K.vline(P,TV_S0,{col:TV_V,a:sa,label:'指数は 1,000 のまま'});
  if(TV_C0-pr>1.5)K.gap(P,TV_S0,pr,TV_C0,{col:RED,label:tv_s(pr-TV_C0),a:sa});
  K.dot(P,TV_S0,pr,{pulse:t,a:sa});
  K.legend(P.x0+14,P.y0+12,[[DIM,'満期の値段',{dash:[7,5]}],[GOLD,'いまの値段の曲線'],[GOLD,'残り '+tv_d2(TV_D0)+' 日（うすい線）',{dash:[6,5]}]],{col:true,a:seg(u,1.4,2)});
  K.slider(930,126,290,1-D/TV_D0,'日がたつ →',{val:'残り '+tv_d2(Math.round(D*100)/100)+' 日',col:TV_V,a:sa});
  K.num(1075,262,pr,{fmt:v=>v.toFixed(2),label:'コールの値段（S ＝ 1,000）',col:GOLD,size:52,a:sa});
  K.num(1075,382,pr-TV_C0,{fmt:v=>tv_s(v),label:'最初からの変化',col:RED,size:44,a:sa});
  pill('満期の折れ線へ向かって沈む',1075,500,TV_V,{size:18,a:seg(u,12.2,13)});
  txt('満期には、折れ線に重なる',1075,544,17,DIM,{a:seg(u,13,13.8)});
  tv_note()},'cool');
cap(.5,4.6,'指数は 1,000 のまま、日がたつと、どうなるか。');
cap(5,10.2,'曲線が、満期の折れ線へ沈みます。');
cap(10.6,15.6,'減ったのは、時間価値。満期にはなくなります。');ev(2.4,'tick');ev(5.8,'tick');ev(8.6,'tick');ev(12.4,'ok');

// ============================================================ 5. 残り日数の線：セータ
scene(16,'セータ ＝ 1 日で減る値段',TAG,(u,d,t)=>{K.bg('grid',t);
  const D=TV_D0-(TV_D0-TV_D2)*ease(seg(u,3.6,11));
  const f=DD=>tv_c(TV_S0,DD);
  const P=K.plot(40,70,830,570,{xr:[0,100],yr:[0,45],xt:[0,20,40,60,80,100],yt:[0,10,20,30,40],fx:v=>String(v),xl:'残り日数（指数 ＝ 1,000 のまま）',yl:'コールの値段（ポイント）'});
  K.fn(P,f,{k:ease(seg(u,.3,2.2)),col:GOLD});
  [TV_D0,TV_D1,TV_D2].forEach(v=>K.tangent(P,f,v,{len:150,col:TEAL,lw:1.6,a:seg(u,2.2,3)*.4}));
  const sa=seg(u,2.4,3);
  K.tangent(P,f,D,{len:300,col:TEAL,a:sa});
  K.dot(P,D,f(D),{pulse:t,a:sa});
  arrow(P.X(78),P.Y(3.5),P.X(22),P.Y(3.5),DIM,{lw:3,a:seg(u,1.4,2)});
  txt('日が過ぎる向き',P.X(50),P.Y(3.5)-18,16,DIM,{a:seg(u,1.4,2)});
  K.slider(930,126,290,1-D/TV_D0,'日がたつ →',{val:'残り '+tv_d2(Math.round(D*100)/100)+' 日',col:TV_V,a:sa});
  K.num(1075,260,tv_th(TV_S0,D),{fmt:v=>tv_n(v,3),label:'セータ（日が過ぎる向きの傾き・1 日あたり）',col:TEAL,size:50,a:sa});
  K.num(1075,380,tv_day(D),{fmt:v=>tv_n(v,3),label:'1 日短くして、計算し直した変化',col:GOLD,size:44,a:sa});
  const e=seg(u,11.2,12);
  pill('満期に近いほど、1 日の減りは大きい',1075,490,TV_V,{size:17,a:e});
  txt('セータは目安。満期の近くでは、ずれる',1075,534,17,DIM,{a:seg(u,12.4,13.2)});
  tv_note()},'cool');
cap(.5,5.2,'残り日数の線で見ます。左へ進む傾きが、セータ。');
cap(5.6,11,'満期へ近づくほど、線は急に下がります。');
cap(11.4,15.6,'1 日の減りは、−0.231 から −0.786 へ。');ev(2.6,'tick');ev(4,'tick');ev(11.2,'big');ev(12.6,'tick');

// ============================================================ 6. セータの山（指数のどこで大きいか）
scene(13,'セータは、権利行使価格のあたりで大きい',TAG,(u,d,t)=>{K.bg('grid',t);
  const S=TV_S0-100*ease(seg(u,3,5.2))+200*ease(seg(u,6,9))-100*ease(seg(u,9.6,11));
  const P=K.plot(40,70,830,570,{xr:[800,1200],yr:[-.3,.05],xt:[800,900,1000,1100,1200],yt:[-.3,-.2,-.1,0],fx:v=>tv_k(v),fy:v=>K.fmt(v),xl:'原資産の値段 S（ポイント）',yl:'セータ（1 日あたり・ポイント）',zero:true});
  K.fn(P,SS=>tv_th(SS),{k:ease(seg(u,.3,2.2)),col:TEAL,fill:'zero',fillA:.13});
  K.vline(P,TV_K,{label:'権利行使価格',col:TV_V,k:seg(u,1,1.8)});
  const sa=seg(u,2.4,3),th=tv_th(S);
  K.vline(P,S,{col:TV_V,to:th,solid:true,a:sa});
  K.dot(P,S,th,{col:TEAL,r:7,pulse:t,a:sa});
  K.slider(930,126,290,(S-800)/400,'原資産の値段 S',{val:tv_k(Math.round(S)),col:TV_V,a:sa});
  K.num(1075,262,th,{fmt:v=>tv_n(v,3),label:'コールのセータ（1 日あたり）',col:TEAL,size:52,a:sa});
  K.num(1075,382,tv_c(S),{fmt:v=>v.toFixed(2),label:'コールの値段',col:GOLD,size:44,a:sa});
  const near=Math.abs(S-TV_K)<30;
  pill(near?'ここが、1 日の減りの最大のあたり':'離れるほど、減りは小さい',1075,500,near?TV_V:BLUE,{size:17,a:sa});
  tv_note()},'cool');
cap(.5,4.6,'指数を動かして、セータを見ます。');
cap(5,9.4,'権利行使価格のあたりで、いちばん深くなる。');
cap(9.8,12.8,'離れると、0 に近づきます。');ev(3.4,'tick');ev(6.4,'tick');ev(10,'ok');

// ============================================================ 7. ゆれの大きさで、曲線が持ち上がる
scene(15,'σ を動かすと、曲線が上下する',TAG,(u,d,t)=>{K.bg('grid',t);
  const vol=20+10*ease(seg(u,2.4,5))-20*ease(seg(u,6,9.4))+11*ease(seg(u,10.2,12));
  const P=K.plot(40,70,830,570,{xr:[850,1150],yr:[0,160],xt:tv_xt,yt:[0,40,80,120,160],fx:v=>tv_k(v),xl:'原資産の値段 S（ポイント）',yl:'コールの値段（ポイント）'});
  K.fn(P,TV_PAY,{k:ease(seg(u,.3,1.4)),col:DIM,dash:[7,5],glow:false,lw:2.4});
  K.fn(P,S=>tv_c(S),{k:ease(seg(u,.5,1.8)),col:GOLD,a:.42,dash:[6,5],glow:false,lw:2});
  K.fn(P,S=>tv_c(S,TV_D0,vol/100),{k:ease(seg(u,.6,2)),col:GOLD});
  const sa=seg(u,1.8,2.4),pr=tv_c(TV_S0,TV_D0,vol/100);
  K.vline(P,TV_S0,{col:TV_V,a:sa,label:'指数は 1,000 のまま'});
  if(Math.abs(pr-TV_C0)>.8)K.gap(P,TV_S0,TV_C0,pr,{col:pr>TV_C0?GREEN:RED,label:tv_s(pr-TV_C0),a:sa});
  K.dot(P,TV_S0,pr,{pulse:t,a:sa});
  K.legend(P.x0+14,P.y0+12,[[DIM,'満期の値段',{dash:[7,5]}],[GOLD,'σ ＝ 20％（うすい線）',{dash:[6,5]}],[GOLD,'いまの σ の曲線']],{col:true,a:seg(u,1.4,2)});
  K.slider(930,126,290,(vol-5)/30,'ボラティリティ σ',{val:tv_vp(vol)+'％',col:TV_V,a:sa});
  K.num(1075,262,pr,{fmt:v=>v.toFixed(2),label:'コールの値段（S ＝ 1,000）',col:GOLD,size:52,a:sa});
  K.num(1075,382,pr-TV_C0,{fmt:v=>tv_s(v),label:'σ ＝ 20％からの変化',col:pr>=TV_C0?GREEN:RED,size:44,a:sa});
  pill('σ が上がると、値段も上がる',1075,500,GREEN,{size:18,a:seg(u,12.2,13)});
  txt('ゆれが大きいほど、権利の価値が高い',1075,544,16,DIM,{a:seg(u,12.8,13.6)});
  tv_note()},'cool');
cap(.5,5.6,'次は、ボラティリティ。ゆれの大きさです。');
cap(6,10.2,'上げると曲線が持ち上がり、下げると沈む。');
cap(10.4,14.8,'21％なら 43.08。約 1.99 高い。');ev(2.8,'tick');ev(6.4,'tick');ev(10.6,'tick');ev(12.4,'ok');

// ============================================================ 8. ベガ ＝ σ の線の傾き
scene(14,'ベガ ＝ σ が 1％ポイント動いたときの変化',TAG,(u,d,t)=>{K.bg('grid',t);
  const vol=20+10*ease(seg(u,2.4,5))-20*ease(seg(u,5.8,9))+11*ease(seg(u,9.6,11.6));
  const f=v=>tv_c(TV_S0,TV_D0,v/100);
  const P=K.plot(40,70,830,570,{xr:[5,40],yr:[0,80],xt:[10,20,30,40],yt:[0,20,40,60,80],fx:v=>v+'％',xl:'ボラティリティ σ（年）',yl:'コールの値段（S ＝ 1,000）'});
  K.fn(P,f,{k:ease(seg(u,.3,2)),col:GOLD});
  K.tangent(P,f,20,{len:520,col:TEAL,k:ease(seg(u,1.4,2.6)),a:.8});
  const sa=seg(u,2,2.6),ex=f(vol)-TV_C0,ap=TV_VG*(vol-20);
  K.dot(P,20,TV_C0,{pulse:t,a:sa});
  K.vline(P,vol,{col:TV_V,a:sa});
  K.dot(P,vol,f(vol),{col:GOLD,r:6.5,a:sa});K.dot(P,vol,TV_C0+ap,{col:TEAL,r:5,a:sa});
  if(Math.abs(vol-20)>.5)K.gap(P,vol,TV_C0,f(vol),{col:vol>20?GREEN:RED,label:tv_s(ex),a:sa});
  K.legend(P.x0+14,P.y0+12,[[GOLD,'計算し直した値段'],[TEAL,'接線（ベガの見積もり）']],{col:true,a:seg(u,1.4,2)});
  K.slider(930,126,290,(vol-5)/35,'ボラティリティ σ',{val:tv_vp(vol)+'％',col:TV_V,a:sa});
  K.num(1075,250,TV_VG,{fmt:v=>v.toFixed(2),label:'ベガ（1％ポイントあたり）',col:GREEN,size:56,a:seg(u,2.4,3.2)});
  K.num(1075,370,ap,{fmt:v=>tv_s(v),label:'ベガ × σ の動き',col:TEAL,size:40,a:sa});
  K.num(1075,470,ex,{fmt:v=>tv_s(v),label:'計算し直した変化',col:GOLD,size:40,a:sa});
  const gp=tv_r2(ex)-tv_r2(ap);
  txt('ずれ '+tv_s(gp),1075,540,18,DIM,{a:sa*clamp((Math.abs(vol-20)-3)/2)});
  pill('大きく動くと、少しずれる',1075,596,TV_V,{size:17,a:seg(u,9.2,10)*(1-seg(u,9.6,10))});
  pill('1％ポイントの動き：ベガのとおり',1075,596,GREEN,{size:17,a:seg(u,11.8,12.6)});
  tv_note()},'cool');
cap(.5,4.4,'σ の線の傾きが、ベガです。');
cap(4.8,9.2,'20％から 30％、10％へ。ほぼ直線です。');
cap(9.6,13.8,'1％ポイントなら、約 1.99 動きます。');ev(2.8,'tick');ev(6,'tick');ev(10,'tick');ev(12,'ok');

// ============================================================ 9. 金額に直す、買いと売り
scene(14,'円に直す。買いと売りで、符号が逆',TAG,(u,d,t)=>{K.bg('desk',t,{ground:false});
  const flip=u>7.6,sg=flip?-1:1;
  const th=[tv_r3(TV_TH),tv_r3(TV_THP)],vg=tv_r2(TV_VG);
  const col=v=>v>0?GREEN:RED;
  const cell=(v,dd,yen)=>({s:(v>0?'+':'')+(yen?tv_k:tv_n)(v,dd),col:col(v)});
  const rowOf=(name,tv)=>[name,
    cell(sg*tv,3,0),cell(Math.round(sg*tv*TV_M),0,1),cell(sg*vg,2,0),cell(Math.round(sg*vg*TV_M),0,1)];
  const rows=[rowOf(flip?'コール 1 枚（売り）':'コール 1 枚（買い）',th[0]),rowOf(flip?'プット 1 枚（売り）':'プット 1 枚（買い）',th[1])];
  const tb=seg(u,.6,1.2);
  txt(flip?'売りの建玉':'買いの建玉',640,92,32,flip?RED:GREEN,{w:800,a:tb});
  K.table(110,140,{cols:[{label:'建玉',w:250},{label:['時間 1 日','（ポイント）'],w:170,al:'r'},{label:['時間 1 日','（円）'],w:140,al:'r'},{label:['σ ＋1％ポイント','（ポイント）'],w:190,al:'r',},{label:['σ ＋1％ポイント','（円）'],w:170,al:'r'}],
    rows,k:seg(u,1,3)*2,rowH:88,hdrH:70,size:30,hsize:18,col:TV_V,a:tb});
  const f1=seg(u,3.6,4.4);
  const sp=v=>(v>0?'+':'')+v;
  K.mtxt(sp(tv_n(sg*th[0],3))+' × '+tv_k(TV_M)+' 円 ＝ '+sp(tv_n(Math.round(sg*th[0]*TV_M),0))+' 円',640,440,26,INK,{a:f1});
  K.mtxt(sp((sg*vg).toFixed(2).replace('-',K.MINUS))+' × '+tv_k(TV_M)+' 円 ＝ '+sp(tv_k(Math.round(sg*vg*TV_M)))+' 円',640,492,26,INK,{a:seg(u,4.6,5.4)});
  txt('（コール 1 枚。表示のポイント × 乗数 1,000 円）',640,540,17,DIM,{a:seg(u,5.2,6)});
  K.burst(640,92,seg(u,7.6,8.4),RED,{r0:90,r:40});
  pill('買い：時間が過ぎると評価が減り、σ が上がると増える',640,600,GREEN,{size:19,a:seg(u,6.2,7)*(flip?0:1)});
  pill('売り：時間が過ぎると評価が増え、σ が上がると減る',640,600,RED,{size:19,a:seg(u,8.6,9.4)*(flip?1:0)});
  txt('プットのセータは −0.204、ベガはコールと同じ 1.99',640,650,18,DIM,{a:seg(u,10,10.8)});
  tv_note()},'warm');
cap(.5,5,'乗数 1,000 円を掛けると、金額になります。');
cap(5.4,9.2,'買いなら、1 日で約 231 円減ります。');
cap(9.6,13.8,'売りに回ると、符号が逆になります。');ev(1.6,'tick');ev(4,'tick');ev(7.8,'whoosh');ev(9,'tick');

// ============================================================ 10. 残りが短いと
scene(16,'満期が近いと、時間に敏感でゆれに鈍い',TAG,(u,d,t)=>{K.bg('grid',t);
  const D=TV_D0*Math.pow(TV_D2/TV_D0,ease(seg(u,2.6,9.6)));
  const A=K.plot(40,66,830,300,{xr:[850,1150],yr:[-.9,.05],xt:tv_xt,yt:[-.8,-.4,0],fx:v=>tv_k(v),fy:v=>K.fmt(v),yl:'セータ（1 日あたり）',zero:true});
  const B=K.plot(40,380,830,280,{xr:[850,1150],yr:[0,2.3],xt:tv_xt,yt:[0,1,2],fx:v=>tv_k(v),fy:v=>K.fmt(v),xl:'原資産の値段 S（ポイント）',yl:'ベガ（1％ポイント）'});
  K.fn(A,S=>tv_th(S,TV_D0),{k:ease(seg(u,.3,1.4)),col:TEAL,a:.38,dash:[6,5],glow:false,lw:2});
  K.fn(B,S=>tv_vg(S,TV_D0),{k:ease(seg(u,.3,1.4)),col:GREEN,a:.38,dash:[6,5],glow:false,lw:2});
  K.fn(A,S=>tv_th(S,D),{k:ease(seg(u,.4,1.8)),col:TEAL});
  K.fn(B,S=>tv_vg(S,D),{k:ease(seg(u,.4,1.8)),col:GREEN});
  K.vline(A,TV_K,{label:'権利行使価格',col:TV_V,k:seg(u,.6,1.4)});
  const sa=seg(u,1.6,2.2);
  K.vline(B,TV_S0,{col:TV_V,a:sa});
  K.dot(A,TV_S0,tv_th(TV_S0,D),{col:TEAL,r:6.5,a:sa});K.dot(B,TV_S0,tv_vg(TV_S0,D),{col:GREEN,r:6.5,a:sa});
  K.legend(B.x1-290,B.y0+10,[[DIM,'残り '+tv_d2(TV_D0)+' 日（うすい線）',{dash:[6,5]}]],{a:seg(u,1.8,2.4)});
  K.slider(930,126,290,1-D/TV_D0,'日がたつ →',{val:'残り '+tv_d2(Math.round(D*100)/100)+' 日',col:TV_V,a:sa});
  txt('指数 ＝ 権利行使価格（ATM）のとき',1075,210,17,DIM,{a:sa});
  K.num(1075,290,tv_th(TV_S0,D),{fmt:v=>tv_n(v,3),label:'セータ（1 日あたり）',col:TEAL,size:50,a:sa});
  K.num(1075,420,tv_vg(TV_S0,D),{fmt:v=>v.toFixed(2),label:'ベガ（1％ポイント）',col:GREEN,size:50,a:sa});
  pill('時間の影響は、大きくなる',1075,540,TEAL,{size:18,a:seg(u,10.2,11)});
  pill('ゆれの影響は、小さくなる',1075,590,GREEN,{size:18,a:seg(u,11.2,12)});
  tv_note()},'cool');
cap(.5,5.2,'残りの日数を、短くしていきます。');
cap(5.6,10.6,'セータは深く、ベガは小さくなる。');
cap(11,15.8,'1.99 が 0.56 に。短い満期は、ゆれに鈍い。');ev(2.8,'tick');ev(9.8,'big');ev(10.4,'tick');ev(11.4,'tick');

// ============================================================ 11. ガンマとセータ：同じ場所・同じ時期に大きい
scene(13,'ガンマの大きいところは、セータも大きい',TAG,(u,d,t)=>{K.bg('grid',t);
  const D=TV_D0-(TV_D0-TV_D2)*ease(seg(u,2.6,9.6));
  const gr=DD=>tv_o(TV_S0,DD).gamma/TV_GM,tr=DD=>tv_th(TV_S0,DD)/TV_TH;
  const P=K.plot(40,70,830,570,{xr:[5,95],yr:[0,4],xt:[10,30,50,70,90],yt:[0,1,2,3,4],fx:v=>String(v),fy:v=>v+' 倍',xl:'残り日数（S ＝ K のとき。右から左へ読む）',yl:'91.25 日のときを 1 とした大きさ'});
  K.fn(P,gr,{k:ease(seg(u,.3,2)),col:GREEN,xr:[6,TV_D0]});
  K.fn(P,tr,{k:ease(seg(u,.8,2.4)),col:TEAL,xr:[6,TV_D0],dash:[9,6],glow:false,lw:2.4});
  const sa=seg(u,2,2.6);
  K.vline(P,D,{col:TV_V,a:sa});
  K.dot(P,D,gr(D),{col:GREEN,r:6.5,a:sa});K.dot(P,D,tr(D),{col:TEAL,r:6.5,a:sa});
  K.legend(P.x0+14,P.y0+12,[[GREEN,'ガンマ'],[TEAL,'セータ（絶対値）']],{col:true,a:seg(u,1.2,1.8)});
  K.slider(930,126,290,1-D/TV_D0,'日がたつ →',{val:'残り '+tv_d2(Math.round(D*100)/100)+' 日',col:TV_V,a:sa});
  K.num(1075,262,gr(D),{fmt:v=>v.toFixed(2)+' 倍',label:'ガンマ（'+TV_GM.toFixed(5)+' が、'+tv_o(TV_S0,D).gamma.toFixed(5)+'）',col:GREEN,size:46,a:sa});
  K.num(1075,382,tr(D),{fmt:v=>v.toFixed(2)+' 倍',label:'セータ（'+tv_n(TV_TH,3)+' が、'+tv_n(tv_th(TV_S0,D),3)+'）',col:TEAL,size:46,a:sa});
  pill('買い：ガンマは ＋、セータは −',1075,500,TV_V,{size:18,a:seg(u,10,10.8)});
  txt('動く力と、毎日の減りは、ならんで増える',1075,548,16,DIM,{a:seg(u,10.8,11.6),w:700});
  tv_note()},'cool');
cap(.5,5.4,'ガンマは、指数が動くときの傾きの変わり方。');
cap(5.8,10.2,'満期が近づくと、ガンマも、セータも大きい。');
cap(10.2,12.9,'買い手は、ガンマ＋・セータ−の側。');ev(2.8,'tick');ev(9.8,'big');ev(10.4,'tick');

// ============================================================ 12. 実務の目：何で割った値か
scene(14,'実務の目：何で割った値か',TAG,(u,d,t)=>{K.bg('desk',t,{ground:false});
  const Dv=365-65*ease(seg(u,6.6,8.6))+65*ease(seg(u,10.6,12));
  // 左：セータ
  txt('セータ：年あたりの値を、1 日あたりに直す',330,92,21,GOLD,{w:560,a:seg(u,.3,.9)});
  const a1=seg(u,.8,1.4),a2=seg(u,1.8,2.4),a3=seg(u,2.8,3.4);
  rr(50,130,220,90,12,{fill:'rgba(8,16,30,.9)',stroke:TEAL,lw:2.5,a:a1});
  txt('年あたりの値',160,158,17,DIM,{a:a1});K.mtxt(tv_n(TV_TH_ANN,2),160,196,30,INK,{a:a1});
  line(270,175,370,175,GOLD,3,{a:a2});pill('÷ 365',320,148,GOLD,{size:17,a:a2});
  rr(370,130,220,90,12,{fill:'rgba(8,16,30,.9)',stroke:TEAL,lw:2.5,a:a3});
  txt('1 日あたり',480,158,17,DIM,{a:a3});K.mtxt(tv_n(TV_TH,3),480,196,30,TEAL,{a:a3});
  // 右：ベガ
  txt('ベガ：σ の 1.00 あたりを、1％ポイントあたりに直す',930,92,21,GOLD,{w:560,a:seg(u,3.8,4.4)});
  const b1=seg(u,4.2,4.8),b2=seg(u,5.2,5.8),b3=seg(u,6.2,6.8);
  rr(660,130,220,90,12,{fill:'rgba(8,16,30,.9)',stroke:GREEN,lw:2.5,a:b1});
  txt('σ の 1.00 あたり',770,158,17,DIM,{a:b1});K.mtxt(TV_VG_RAW.toFixed(2),770,196,30,INK,{a:b1});
  line(880,175,970,175,GOLD,3,{a:b2});pill('÷ 100',925,148,GOLD,{size:17,a:b2});
  rr(970,130,220,90,12,{fill:'rgba(8,16,30,.9)',stroke:GREEN,lw:2.5,a:b3});
  txt('1％ポイントあたり',1080,158,17,DIM,{a:b3});K.mtxt(TV_VG.toFixed(2),1080,196,30,GREEN,{a:b3});
  // 下：割り方で変わる
  const c1=seg(u,5.8,6.6);
  txt('同じ式でも、割る日数が違うと、値が違って見える（例）',330,330,19,INK,{w:620,a:c1});
  K.slider(60,400,500,(Dv-300)/65,'割る日数（例）',{val:Math.round(Dv)+' 日',col:TV_V,a:c1});
  K.num(330,500,TV_TH_ANN/Dv,{fmt:v=>tv_n(v,3),label:'セータ（1 日あたり）',col:TEAL,size:56,a:c1});
  const e1=seg(u,9.2,10);
  K.cross(930,370,30,RED,e1);
  txt('198.91 を 1％ポイントの値と読むと、100 倍',930,420,19,RED,{w:560,a:e1});
  K.mtxt(TV_VG_RAW.toFixed(2)+'  と  '+TV_VG.toFixed(2),930,470,30,INK,{a:e1});
  pill('書類の値は、何で割ったかを確かめる',930,560,TV_V,{size:20,a:seg(u,11.6,12.4)});
  txt('システムの表示と、報告の書類で、単位をそろえる',930,606,17,DIM,{w:560,a:seg(u,12.2,13)});
  tv_note()},'warm');
cap(.5,5.6,'ここでは、セータは年の値を 365 で、ベガは 100 で割る。');
cap(6,10.4,'割る日数が違えば、値も違って見えます。');
cap(10.8,13.8,'何で割った値かを、確かめます。');ev(1.6,'tick');ev(5,'tick');ev(7,'tick');ev(9.4,'no');ev(11.8,'ok');

// ============================================================ 13. 落とし穴
scene(16,'落とし穴：保証ではない、一定でもない',TAG,(u,d,t)=>{K.bg('desk',t,{ground:false});
  // 左：売りのセータは保証ではない（コール 1 枚の売り。評価の変化・ポイント）
  const E100=tv_c(TV_S0+100)-TV_C0;
  const lx=60,zx=540,sc=5.2,BH=56;
  txt('① 売りのセータは、利益の保証ではない',lx,100,22,GOLD,{al:'left',w:600,a:seg(u,.3,.9)});
  txt('コール 1 枚の売り：評価の変化（ポイント）',lx,140,17,DIM,{al:'left',a:seg(u,.5,1.1)});
  line(zx,170,zx,520,DIM,2,{a:seg(u,.6,1.2)});
  const rows=[['時間が 1 日過ぎる',-TV_TH,TEAL,1.6],['σ が ＋1％ポイント',-TV_VG,GOLD,3.2],['指数が ＋100 ポイント',-E100,RED,4.8]];
  rows.forEach((r,i)=>{const g=ease(seg(u,r[3],r[3]+1.4)),y=215+i*112,w=r[1]*sc*g;
    txt(r[0],lx,y-20,21,INK,{al:'left',w:420,a:g>0?1:0});
    rr(w>=0?zx:zx+w,y,Math.max(Math.abs(w),2.5),BH-10,5,{fill:w>=0?'rgba(143,211,166,.3)':'rgba(240,117,106,.28)',stroke:w>=0?GREEN:RED,lw:2.5,a:g>0?1:0});
    K.mtxt(tv_s(r[1],r[1]>-1.5&&r[1]<1.5&&Math.abs(r[1])<.5?3:2),w>=0?zx+Math.abs(w)+10:zx+w-10,y+(BH-10)/2,24,w>=0?GREEN:RED,{al:w>=0?'left':'right',a:g>.6?1:0})});
  pill('コールの売りの損失は、限定されない',lx+270,570,RED,{size:19,a:seg(u,6.6,7.4)});
  // 右：毎日同じ額ではない
  const rx=700,rs=520;
  txt('② 毎日、同じ額が減るわけではない',rx,100,22,GOLD,{al:'left',w:600,a:seg(u,7.8,8.4)});
  txt('セータ（1 日あたり・ポイント）',rx,140,17,DIM,{al:'left',a:seg(u,8,8.6)});
  [[TV_D0,TV_B.theta/365],[TV_D1,TV_B1.theta/365],[TV_D2,TV_B2.theta/365]].forEach((r,i)=>{
    const g=ease(seg(u,8.6+i*1.2,9.8+i*1.2)),y=215+i*112;
    txt('残り '+tv_d2(r[0])+' 日',rx,y-20,21,INK,{al:'left',w:400,a:g>0?1:0});
    rr(rx,y,-r[1]*rs*g,BH-8,5,{fill:'rgba(92,195,199,.25)',stroke:TEAL,lw:2.5,a:g>0?1:0});
    K.mtxt(tv_n(r[1],3),rx-r[1]*rs*g+10,y+(BH-8)/2,24,TEAL,{al:'left',a:g>.6?1:0})});
  pill('満期が近いほど、減りは大きい',rx+230,570,TEAL,{size:18,a:seg(u,12.6,13.4)});
  pill('値は、架空の例と、配当なし・σ と金利は一定、などの前提のもと',640,650,TV_V,{size:18,a:seg(u,13.8,14.6)});
  tv_note()},'tense');
cap(.5,6.4,'売りのセータは、利益の保証ではありません。');
cap(6.8,11.6,'指数が大きく動くと、損失はそれを上回ることがある。');
cap(12,15.8,'減る額も、日がたつほど大きくなります。');ev(2.2,'tick');ev(5.4,'no');ev(9.6,'tick');ev(13,'tick');

// ============================================================ 14. まとめ
scene(12,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});
  K.recap(u,['セータは、時間が過ぎたときの価格の変化','ベガは、ボラティリティ 1％ポイントの変化','満期が近いと、セータは大きく、ベガは小さい','何日で割った値か、単位を確かめる'],{col:TV_V,step:1.5})},'bright');
cap(.5,5.6,'時間が過ぎる効果と、ゆれの大きさの効果。');
cap(6,11.4,'満期が近いほど、時間に敏感になります。');ev(.8,'tick');ev(2.3,'tick');ev(3.8,'tick');ev(5.3,'ok');

// ============================================================ 15. しめ
scene(14,'',TAG,(u,d,t)=>{endcard(u,t,'時間と、ゆれの大きさを見る。','指数オプション：しくみの説明であり、投資の助言ではありません');
  txt('数字はすべて架空の例です',640,440,20,DIM,{a:seg(u,2.4,3.2)})},'bright');
cap(.8,7,'時間と、ゆれの大きさへの感じやすさ。');ev(2,'big');
