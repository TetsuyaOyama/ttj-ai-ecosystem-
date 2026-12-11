// 担当 C の部品（グラフと市場のしくみ）の見本。1 場面 = 場面の題に使っている部品の名前
const TAG=['KIT C',GOLD];
const _bg=t=>bgPlant(t);
const _hd=(s,u)=>txt(s,640,34,24,INK,{w:800,a:seg(u,0,.6)});
const _bond=y=>K.bond(2,y,10).price;

// 1. K.plot / fn / dot / vline / hline / band / legend / slider / num -----------
scene(9,'K.plot / fn / dot / vline / hline / band / legend / slider / num',TAG,(u,d,t)=>{
  _bg(t);_hd('利回りが動くと、債券の価格はどう動くか（年 2％の利付債・残り 10 年）',u);
  const P=K.plot(40,64,830,590,{xr:[0,6],yr:[70,125],xt:[0,1,2,3,4,5,6],yt:[70,80,90,100,110,120],fx:v=>v+'%',xl:'利回り（年）',yl:'価格（額面 100）'});
  K.band(P,{x:[1.5,3.5],col:BLUE,label:'いまの水準のまわり',a:seg(u,2,3)});
  K.fn(P,y=>K.bond(2,y,5).price,{k:ease(seg(u,.8,3.2)),col:BLUE,lw:2.4,dash:[7,5]});
  K.fn(P,_bond,{k:ease(seg(u,.4,3)),col:GOLD});
  K.hline(P,100,{label:'額面 100',k:seg(u,2.4,3.4)});
  K.vline(P,2,{label:'利回り＝クーポン',k:seg(u,2.6,3.6),to:100,at:'b'});
  const yy=2+2*ease(seg(u,4,7.5));
  K.dot(P,yy,_bond(yy),{label:_bond(yy).toFixed(2),at:'r',pulse:t,a:seg(u,3.6,4.2)});
  K.legend(P.x1-300,P.y0+12,[[GOLD,'残り 10 年'],[BLUE,'残り 5 年',{dash:[7,5]}]],{a:seg(u,1,2)});
  K.slider(930,170,290,yy/6,'利回り',{val:yy.toFixed(2)+'%',a:seg(u,3.6,4.2)});
  K.num(1075,290,_bond(yy),{fmt:v=>v.toFixed(2),label:'価格',col:GOLD,size:56,a:seg(u,3.6,4.2)});
  K.num(1075,420,K.bond(2,yy,10).modD,{fmt:v=>v.toFixed(3),label:'修正デュレーション',col:TEAL,unit:'年',size:44,a:seg(u,4.2,4.8)});
  K.num(1075,540,K.bond(2,yy,10).conv,{fmt:v=>v.toFixed(1),label:'コンベクシティ',col:GREEN,size:44,a:seg(u,4.2,4.8)});
},'cool');
cap(.5,8.5,'利回りが上がると価格は下がります。曲線は債券の式から計算しています。');

// 2. K.tangent / gap / move ------------------------------------------------------
scene(9,'K.tangent / gap / move（デュレーションとコンベクシティ）',TAG,(u,d,t)=>{
  _bg(t);_hd('接線は「近似」。曲がっているぶんが、コンベクシティ',u);
  const P=K.plot(40,64,860,590,{xr:[0,8],yr:[50,125],xt:[0,1,2,3,4,5,6,7,8],yt:[50,60,70,80,90,100,110,120],fx:v=>v+'%',xl:'利回り（年）',yl:'価格'});
  const b0=K.bond(2,2,10),f=_bond,mn=v=>(v<0?'\u2212':'+')+Math.abs(v).toFixed(2);
  K.fn(P,f,{k:1,col:GOLD});
  const m=K.tangent(P,f,2,{k:ease(seg(u,.8,2.2)),len:520,col:TEAL,label:'接線の傾き＝デュレーション'});
  K.move(P,2,6,P.yr[0]+6,{k:ease(seg(u,3,4.4)),label:'利回りが 4% 上がる',col:RED});
  const tl=100+m*(6-2);
  K.vline(P,6,{k:seg(u,3.6,4.6),to:Math.max(f(6),tl),col:RED});
  K.dot(P,6,tl,{r:5,col:TEAL,a:seg(u,4.4,5)});K.dot(P,6,f(6),{r:5,col:GOLD,a:seg(u,4.4,5)});
  K.gap(P,6,tl,f(6),{label:'凸性ぶん '+(f(6)-tl).toFixed(2),k:seg(u,5,6.2),col:GREEN});
  K.dot(P,2,100,{label:'いま 100.00',at:'l',pulse:t});
  K.num(1085,150,b0.modD,{fmt:v=>v.toFixed(3),label:'修正デュレーション',col:TEAL,unit:'年',a:seg(u,1.6,2.4)});
  K.num(1085,290,f(6)-100,{fmt:mn,label:'実際の価格の変化',col:GOLD,size:44,a:seg(u,5,6)});
  K.num(1085,420,tl-100,{fmt:mn,label:'接線の予測',col:TEAL,size:44,a:seg(u,5,6)});
  K.num(1085,550,f(6)-tl,{fmt:mn,label:'差（実際が上）',col:GREEN,size:44,a:seg(u,5.6,6.4)});
},'cool');
cap(.5,8.5,'価格の曲線は、接線よりも上にあります。この差が、凸性です。');

// 3. K.payoff / payoffAt -----------------------------------------------------------
const _c=K.bs(100,100,1,.05,.2,'call').price,_p=K.bs(100,100,1,.05,.2,'put').price;
const _str=[{type:'call',side:1,strike:100,prem:_c,qty:1},{type:'put',side:1,strike:100,prem:_p,qty:1}];
const _ics=[{type:'call',side:1,strike:95,prem:K.bs(100,95,1,.05,.2,'call').price},{type:'call',side:-1,strike:110,prem:K.bs(100,110,1,.05,.2,'call').price}];
scene(9,'K.payoff（満期の損益と、満期前の理論値）',TAG,(u,d,t)=>{
  _bg(t);_hd('指数オプション：同じ権利行使価格の買い 2 本（ストラドルの買い）',u);
  const P=K.plot(40,64,760,590,{xr:[60,140],yr:[-30,40],xt:[60,80,100,120,140],yt:[-20,0,20,40],xl:'満期の指数',yl:'損益',zero:true});
  K.payoff(P,_str,{k:ease(seg(u,.5,3)),now:u>3.6?[{T:.5,r:.05,v:.2},{T:.1,r:.05,v:.2}]:null,beLabel:seg(u,3,3.5)>.9,beFmt:v=>v.toFixed(1)});
  K.vline(P,100,{label:'権利行使価格 100',k:seg(u,1,2),to:-30});
  K.legend(P.x0+14,P.y0+10,[[GOLD,'満期の損益'],[TEAL,'残り 0.5 年の理論値'],[BLUE,'残り 0.1 年の理論値']],{a:seg(u,3.6,4.4),col:true});
  const P2=K.plot(830,64,410,300,{xr:[60,140],yr:[-30,30],xt:[60,100,140],yt:[-20,0,20],zero:true,xl:'満期の指数',yl:'損益（別の戦略）'});
  K.payoff(P2,_ics,{k:ease(seg(u,4,7)),col:GREEN});
  K.num(1035,440,_c+_p,{fmt:v=>v.toFixed(2),label:'払うプレミアム合計',col:GOLD,size:48,a:seg(u,3,3.8)});
  K.num(1035,560,K.payoffAt(_str,120),{fmt:v=>K.signed(v,2),label:'満期に 120 だったときの損益',col:GREEN,size:40,a:seg(u,3,3.8)});
},'cool');
cap(.5,8.5,'満期の損益は折れ線。満期より前の価値は、なめらかな曲線になります。');

// 4. K.dist ---------------------------------------------------------------------------
scene(9,'K.dist（正規分布の山）/ K.slider / K.num',TAG,(u,d,t)=>{
  _bg(t);_hd('1 か月後の指数は、どのくらい散らばるか（年率ボラティリティから計算）',u);
  const vol=.12+.28*ease(seg(u,3,7)),sd=100*vol*Math.sqrt(1/12);
  const P=K.plot(40,64,830,590,{xr:[70,130],yr:[0,1],xt:[70,80,90,100,110,120,130],yt:[],grid:true,xl:'1 か月後の指数',yl:'確率の密度（山の高さ）'});
  const r=K.dist(P,100,sd,{k:ease(seg(u,.4,2.4)),col:BLUE,tail:[-1e9,90],tailLabel:'90 を割り込む確率',showP:true,h:.8});
  K.vline(P,90,{label:'権利行使価格 90',k:seg(u,2.4,3.2),col:RED,solid:true});
  K.slider(930,170,290,(vol-.1)/.4,'ボラティリティ',{val:(vol*100).toFixed(1)+'%',col:BLUE});
  K.num(1075,300,sd,{fmt:v=>v.toFixed(2),label:'1 標準偏差',col:BLUE,size:48});
  K.num(1075,430,r.p*100,{fmt:v=>v.toFixed(1),unit:'%',label:'90 を下回る確率',col:RED,size:48});
  const p2=K.bs(100,90,1/12,.05,vol,'put').price;
  K.num(1075,560,p2,{fmt:v=>v.toFixed(3),label:'プット（行使価格 90）の価格',col:GOLD,size:44});
},'cool');
cap(.5,8.5,'ボラティリティが大きいほど山は広がり、遠い側の確率も増えます。');

// 5. K.bs / ncdf / npdf（グリークス）と、確かめ値の表示 --------------------------
const _expect=[['call',10.4506],['put',5.5735],['delta',.6368],['gamma',.018762],['vega',37.524],['theta',-6.414],['bond 2/2',100.000],['modD',8.983],['macD',9.162],['bond 2/3',91.470]];
scene(10,'K.bs（デルタ・ガンマ・ベガ）/ 確かめ値',TAG,(u,d,t)=>{
  _bg(t);_hd('コール・オプションの感応度（原資産が動くと、どう変わるか）',u);
  const T=1-.75*ease(seg(u,3,8)),mk=(i,yr,fy,key,col,ttl)=>{const px=24+i*418;
    const P=K.plot(px,60,404,330,{xr:[60,140],yr,xt:[60,100,140],yt:null,xl:'原資産',yl:ttl,fy});
    K.fn(P,S=>K.bs(S,100,T,.05,.2,'call')[key],{k:ease(seg(u,.4+i*.4,2.6+i*.4)),col});
    K.fn(P,S=>K.bs(S,100,1,.05,.2,'call')[key],{k:ease(seg(u,.4+i*.4,2.6+i*.4)),col:rgba2(col),lw:1.6,dash:[5,5]});
    K.vline(P,100,{k:seg(u,1,2),to:yr[0]});
    const g=K.bs(100,100,T,.05,.2,'call')[key];K.dot(P,100,g,{col,r:5,a:seg(u,2.4,3)});return P};
  mk(0,[0,1.05],v=>v.toFixed(1),'delta',GOLD,'デルタ');
  mk(1,[0,.06],v=>v.toFixed(2),'gamma',TEAL,'ガンマ');
  mk(2,[0,60],v=>v.toFixed(0),'vega',GREEN,'ベガ（ボラ 1.00 あたり）');
  K.slider(60,450,380,(T-.25)/.75,'残り期間（年）',{val:T.toFixed(2)});
  K.legend(60,490,[[GOLD,'いまの残り期間'],[DIM,'残り 1 年',{dash:[5,5]}]]);
  K.num(640,600,K.bs(100,100,T,.05,.2,'call').delta,{fmt:v=>v.toFixed(4),label:'権利行使価格 100 のデルタ',col:GOLD,size:40});
  // 確かめ値（画面の隅に小さく）
  const c=K.bs(100,100,1,.05,.2,'call'),p=K.bs(100,100,1,.05,.2,'put'),b1=K.bond(2,2,10),b2=K.bond(2,3,10);
  const act=[c.price,p.price,c.delta,c.gamma,c.vega,c.theta,b1.price,b1.modD,b1.macD,b2.price],dec=[4,4,4,6,3,3,3,3,3,3];
  rr(850,440,410,262,10,{fill:'rgba(6,12,24,.9)',stroke:'rgba(147,160,181,.3)',lw:1.2,a:seg(u,4,5)});
  txt('確かめ値（計算 / 期待）',865,458,15,DIM,{al:'left',w:700,a:seg(u,4,5)});
  _expect.forEach((e,i)=>{const ok=Math.abs(act[i]-e[1])<(Math.pow(10,-dec[i])*.6),col2=ok?GREEN:RED,yy=482+i*21.5,aa=seg(u,4.2+i*.15,4.8+i*.15);
    K.mtxt(e[0],865,yy,14,DIM,{al:'left',a:aa});K.mtxt(act[i].toFixed(dec[i]),1090,yy,14,INK,{al:'right',a:aa});K.mtxt(e[1].toFixed(dec[i]),1218,yy,14,col2,{al:'right',a:aa});K.mtxt(ok?'✓':'×',1245,yy,14,col2,{a:aa})});
},'cool');
cap(.5,9.5,'オプションの感応度も、式から計算しています。右下は計算の確かめ値です。');
function rgba2(c){return mix(c,'#0b1626',.3)}

// 6. K.curveShift / pts / morph ----------------------------------------------------------
const _yc=[[.25,.55],[1,.75],[2,.95],[5,1.35],[10,1.75],[20,2.1],[30,2.2]];
scene(9,'K.curveShift / K.pts / K.morph（イールドカーブ）',TAG,(u,d,t)=>{
  _bg(t);_hd('金利が動くと、イールドカーブの形が変わる',u);
  const k1=ease(seg(u,1.2,3.4)),k2=ease(seg(u,4.6,7));
  const A=K.plot(30,64,600,430,{xr:[0,30],yr:[0,3.5],xt:[0,5,10,20,30],yt:[0,1,2,3],fx:v=>v+'年',fy:v=>v+'%',xl:'残り年限',yl:'利回り'});
  K.curveShift(A,_yc,{to:_yc.map(p=>[p[0],p[1]+.5]),k:k1,bp:true});
  txt('全体が +50bp',A.x0+20,A.y0+22,18,GOLD,{al:'left',w:700,a:seg(u,1,1.8)});
  const B=K.plot(650,64,600,430,{xr:[0,30],yr:[0,3.5],xt:[0,5,10,20,30],yt:[0,1,2,3],fx:v=>v+'年',fy:v=>v+'%',xl:'残り年限',yl:'利回り'});
  K.curveShift(B,_yc,{to:_yc.map((p,i)=>[p[0],p[1]+(-.35+.7*Math.min(1,Math.log(1+p[0])/Math.log(31)))]),k:k2});
  txt('スティープ化：短期は下がり、長期は上がる',B.x0+20,B.y0+22,18,GOLD,{al:'left',w:700,a:seg(u,4.4,5.2)});
  K.legend(30,520,[[BLUE,'動く前'],[GOLD,'動いたあと']],{a:seg(u,1,2)});
  K.num(790,590,K.bond(2,2.0,10).price-K.bond(2,2.5,10).price,{fmt:v=>v.toFixed(2),label:'10 年債（クーポン 2％）の価格の下がり幅（利回り 2.0→2.5％）',col:RED,size:44,a:seg(u,3,3.8)});
},'cool');
cap(.5,8.5,'点の列を内挿して、カーブが動く様子を描きます。');

// 7. K.cashflows -------------------------------------------------------------------------------
scene(10,'K.cashflows（割り引く＝現在の価値に寄せる）',TAG,(u,d,t)=>{
  _bg(t);_hd('いま 100 を出して、5 年間、毎年 22 を受け取る（合計 110）',u);
  const items=[{t:0,v:-100,label:'いま 100 を支払う'},{t:1,v:22,label:'22'},{t:2,v:22,label:'22'},{t:3,v:22,label:'22'},{t:4,v:22,label:'22'},{t:5,v:22,label:'22'}];
  const pv=seg(u,5,8.5),r=K.cashflows(130,370,990,items,{k:ease(seg(u,.5,4)),pv,rate:3,h:190,rateLabel:'年 3％ で割り引く',unit:'年'});
  K.num(900,110,r.pvSum+100,{fmt:v=>v.toFixed(2),label:'受け取りの現在価値の合計',col:GOLD,size:52,a:seg(u,8.4,9)});
  txt('受け取りの合計は 110。でも、いまの価値にすると 100 に近づく',640,664,20,INK,{w:700,a:seg(u,8.6,9.4)});
},'cool');
cap(.5,9.5,'遠い将来の受け取りほど、現在の価値は小さくなります。');

// 8. K.tacct -------------------------------------------------------------------------------------------
scene(9,'K.tacct（貸借対照表の増減）',TAG,(u,d,t)=>{
  _bg(t);_hd('同じ縮尺で見くらべる：貸倒れが起きたとき／増資をしたとき',u);
  const k=ease(seg(u,2,5.5)),k2=ease(seg(u,5.5,8.5));
  const R=K.tacct(680,60,560,590,{title:'増資（資本を 10 増やす）',unit:'',left:[{name:'現金',v:20,to:30,col:BLUE},{name:'貸出',v:80,col:TEAL}],right:[{name:'預金',v:90,col:GOLD},{name:'資本',v:10,to:20,col:GREEN}]},{k:k2});
  K.tacct(40,60,560,590,{title:'貸倒れ（貸出が 10 焦げつく）',left:[{name:'現金',v:20,col:BLUE},{name:'貸出',v:80,to:70,col:TEAL}],right:[{name:'預金',v:90,col:GOLD},{name:'資本',v:10,to:0,col:GREEN}]},{k,scale:R.scale});
  txt('預金は減らない。損は、資本が先に受け止める',320,672,18,DIM,{a:seg(u,5,6)});
},'cool');
cap(.5,8.5,'左右の合計は、いつもそろっています。増えた分は明るい縁、減った分は点線の跡です。');

// 9. K.book / K.tape ------------------------------------------------------------------------------------
const _book1={asks:[[100.5,300],[100.6,500],[100.7,800],[100.8,400],[100.9,1200]],bids:[[100.4,400],[100.3,700],[100.2,350],[100.1,900],[100.0,600]],fmt:v=>v.toFixed(1)};
const _book2={asks:[[250.5,1000],[250.6,600],[250.7,800]],bids:[[250.4,900],[250.3,1200],[250.2,700]],fmt:v=>v.toFixed(1)};
const _tp=[[100.5,100,'up'],[100.5,200,'up'],[100.4,300,'down'],[100.6,150,'up'],[100.5,500,'down'],[100.5,120,'up'],[100.7,260,'up'],[100.4,90,'down'],[100.6,300,'up'],[100.5,80,'down']];
scene(10,'K.book（板・成行が食う・先着順）/ K.tape',TAG,(u,d,t)=>{
  _bg(t);txt('成行の買い注文が、売りの板を安い順に食っていく',330,34,22,INK,{w:800,a:seg(u,0,.6)});txt('同じ値段の注文は、先着の順に約定する',950,34,22,INK,{w:800,a:seg(u,0,.6)});
  K.book(30,58,600,520,_book1,{eat:{side:'ask',qty:1000,k:ease(seg(u,1.5,6))},hl:u<1.5?[100.5]:[]});
  K.book(650,58,600,520,_book2,{queue:{price:250.5,orders:[400,250,350],k:ease(seg(u,3,8))}});
  K.tape(30,600,1220,_tp,seg(u,.5,9)*10,{});
},'cool');
cap(.5,9.5,'板は、値段ごとの数量の並びです。成行が来ると、最良の値段から順に消えます。');

// 10. K.fall / K.heat -------------------------------------------------------------------------------------
const _lay=[{name:'普通株（最初の受け手）',v:5,col:RED},{name:'劣後債',v:10,col:GOLD},{name:'優先債',v:25,col:BLUE},{name:'預金・シニア債',v:60,col:TEAL}];
scene(14,'K.fall（損失の滝）/ K.heat（ます目）',TAG,(u,d,t)=>{
  _bg(t);txt('損失が大きくなると、上の層から順に削られる',330,34,22,INK,{w:800,a:seg(u,0,.6)});txt('コールの価格：ボラティリティ × 原資産',950,34,22,INK,{w:800,a:seg(u,0,.6)});
  K.fall(40,62,580,590,_lay,.2*ease(seg(u,.8,8)),{total:100});
  const vols=[10,15,20,25,30,35,40],spots=[80,90,100,110,120],vals=vols.map(v=>spots.map(S=>K.bs(S,100,.5,.05,v/100,'call').price));
  const mx=Math.max(...vals.flat());
  K.heat(660,70,580,520,vals.map(r=>r.map(v=>v/mx)),{rows:vols.map(v=>v+'%'),cols:spots.map(s=>'S='+s),k:seg(u,1,5),bar:true,lo:'安い',hi:'高い',fmt:(v,i,j)=>vals[i][j].toFixed(1),hl:[[2,2]]});
  txt('縦：ボラティリティ　横：原資産　（残り 0.5 年・行使価格 100）',950,640,16,DIM,{a:seg(u,5,6)});
},'cool');
cap(.5,9.5,'損失は、決まった順に層が受け止めます。右は、価格の高低を色で見る表です。');
