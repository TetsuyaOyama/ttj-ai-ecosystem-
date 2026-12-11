// IMEIの解剖学 — 15けたの中身と、検査のけた（sdv-dojo 第53章）
const TAG=['IMEI ANATOMY','#5CC3C7'];
const IA_C='#5CC3C7';
// 本文の架空例：TAC 00123456 ＋ SNR 123456 ＋ CD 2
const IA_IMEI='001234561234562',IA_14='00123456123456';
const IA_D=Array.from(IA_14).map(Number);
const IA_DS=v=>v>9?Math.floor(v/10)+v%10:v;                       // 10 以上は各けたの和
const IA_DBL=IA_D.map((v,i)=>i%2===1?v*2:null);                    // 左から偶数番目だけ 2 倍
const IA_CON=IA_D.map((v,i)=>i%2===1?IA_DS(v*2):v);                // 寄与値
const IA_CUM=[];IA_CON.reduce((s,v,i)=>(IA_CUM[i]=s+v),0);        // 合計の途中経過（最後は 48）
const IA_EVEN=[1,3,5,7,9,11,13];                                    // 0 始まりで、左から偶数番目
// 各けたのまとまりを、指定の秒から順に出す k（K.digits 用）
function ia_k(u,ts,d=1.3){let k=0;ts.forEach(t0=>{k+=seg(u,t0,t0+d)});return k}
function ia_idx(u,ts){let n=-1;ts.forEach((t0,i)=>{if(u>=t0)n=i});return n}
function ia_ex(a=1,s='例（架空の値）',px=1150,py=692){pill(s,px,py,DIM,{size:15,a,w:700})}
function ia_note(s,px,py,w,col,a=1){rr(px-w/2,py-26,w,52,12,{fill:'rgba(8,16,30,.94)',stroke:col,lw:2.5,a,glow:col,blur:10});K.fit(s,px,py+1,w-36,21,INK,{w:700,a})}
function ia_cell(px,py,w,h,s,col,a=1,o={}){rr(px-w/2,py-h/2,w,h,8,{fill:o.fill||'rgba(8,16,30,.95)',stroke:col,lw:o.lw||2.5,a,glow:o.glow===false?null:col,blur:8});K.mtxt(s,px,py+1,o.size||26,o.tc||col,{w:700,a})}
function ia_head(u,s){const a=seg(u,0,.6);K.tcu(110,140,{s:.75,on:1,a});txt(s,190,128,30,IA_C,{w:900,al:'left',a});ia_ex(seg(u,.2,.8),'例（架空の値）',250,168)}
function ia_chip(px,py,s,col,a=1,w=190){rr(px-w/2,py-22,w,44,12,{fill:'rgba(8,16,30,.95)',stroke:col,lw:2.5,a,glow:col,blur:10});K.fit(s,px,py+1,w-24,20,col,{w:900,a})}
// 偶数番目の 7 けたの位置（K.digits の cell=54、単一グループ、14 けたのとき）
const ia_cx=(i,cell)=>640+(i-6.5)*(cell+4);

// ===== 1 題 =====
scene(6,'',TAG,(u,d,t)=>{K.bg('grid',t);const a=seg(u,.4,1.2);
  title('IMEIの解剖学','15けたの中身と、検査のけた',a,{y:200,size:84});
  K.digits(640,470,IA_IMEI,[{n:8,label:'TAC',sub:'型式',col:GOLD},{n:6,label:'SNR',sub:'製造番号',col:BLUE},{n:1,label:'CD',sub:'検査桁',col:RED}],{cell:48,gap:14,k:ia_k(u,[1.4,2.3,3.2],.9),a:seg(u,1.2,1.8)});
  ia_ex(seg(u,1.6,2.2));
},'bright');
cap(1,5.6,'IMEIの15けたを、1けたずつ開けていく。');ev(.8,'ding');ev(1.6,'tick');ev(2.5,'tick');ev(3.4,'tick');

// ===== 2 つかみ：ログの末尾が 0 =====
scene(12,'ログの15けた目が0',TAG,(u,d,t)=>{K.bg('room',t,{dim:.25});
  const a0=seg(u,.2,.8);
  K.console(60,100,700,210,['… 接続を受け付けた','IMEI = 001234561234560','… 接続を受け付けた'],seg(u,.4,2.4)*3,{title:'網側のログ（架空の例）',hl:1,hlc:GOLD,t,size:21});
  K.tcu(990,200,{s:1.4,label:'通信モジュール',a:a0,on:1});
  const D=K.digits(640,500,'001234561234560',[{n:14,label:'先頭の14けた',col:IA_C},{n:1,label:'末尾',sub:'0 でいいの？',col:RED}],{cell:50,gap:16,k:seg(u,3,4.6)+seg(u,4.8,5.6),mark:u>5.8?[14]:[],markCol:RED});
  K.burst(D.cx(14),500,seg(u,5.8,6.6),RED,{r:56});
  txt('？',D.cx(14)+90,500,54,RED,{w:900,a:seg(u,6,6.6)*(.65+.35*Math.sin(t*5))});
  ia_ex(seg(u,.8,1.4));
},'warm');
cap(.5,6.2,'ログのIMEIは15けた。でも、末尾が0だ。これは正しいのか。');cap(6.6,11.8,'答えは、番号の中にある。まず中身を開けよう。');ev(.6,'blip');ev(3.2,'tick');ev(5.8,'alarm');

// ===== 3 15けたの三つ（と、古い書き方） =====
scene(16,'15けたの三つの部分',TAG,(u,d,t)=>{K.bg('paper',t,{dim:.2});
  ia_head(u,'IMEI を開ける');
  K.digits(640,285,IA_IMEI,[{n:8,label:'TAC',sub:'型式割当コード',col:GOLD},{n:6,label:'SNR',sub:'製造番号',col:BLUE},{n:1,label:'CD',sub:'検査桁',col:RED}],{cell:50,gap:14,k:ia_k(u,[1,3.6,6.2])});
  const o=seg(u,8.6,9.4);
  if(o>0){txt('2004年以前の書き方',640,440,22,DIM,{w:800,a:o});
    K.digits(640,515,IA_IMEI,[{n:6,label:'TAC',sub:'6けた',col:GOLD},{n:2,label:'FAC',sub:'最終組立工場',col:GREEN},{n:6,label:'SNR',col:BLUE},{n:1,label:'CD',col:RED}],{cell:44,gap:14,k:ia_k(u,[9.4,10.2,11,11.8],.8),a:o});
    ia_note('区切りがちがっても、全体が15けたなら同じIMEI',640,668,860,GOLD,seg(u,12.8,13.6))}
},'cool');
cap(.4,8.2,'IMEIは15けた。型式のTAC、製造番号のSNR、検査のけたのCD。');cap(8.6,15.6,'古い資料はTAC6けたとFAC2けた。全体が15けたなら同じ番号だ。');ev(1.1,'tick');ev(3.7,'tick');ev(6.3,'tick');ev(12.9,'ding');

// ===== 4 TAC と SNR を開ける（寄る） =====
scene(18,'TACとSNR',TAG,(u,d,t)=>{K.bg('grid',t);
  const e1=ease(seg(u,1,3)),e2=ease(seg(u,9.6,11.4)),e3=ease(seg(u,15.6,17.4));
  const cx=640+(432-640)*e1+(836-432)*e2+(640-836)*e3,z=1+.6*e1+.1*e2-.7*e3;
  const mk=(u>5.6&&u<9.4)?[0,1]:(u>=11.6&&u<15.6)?[8,9,10,11,12,13]:[];
  K.cam(cx,330,z,()=>{K.digits(640,330,IA_IMEI,[{n:8,label:'TAC',sub:'型式割当コード',col:GOLD},{n:6,label:'SNR',sub:'製造番号',col:BLUE},{n:1,label:'CD',sub:'検査桁',col:RED}],{cell:52,gap:12,mark:mk,markCol:mk[0]===0?GOLD:BLUE})});
  ia_head(u,'前の14けたを開ける');
  const n1=seg(u,3.2,3.8)*(1-seg(u,5.6,6)),n2=seg(u,6,6.6)*(1-seg(u,9,9.4)),n3=seg(u,11.8,12.4)*(1-seg(u,15.4,15.8));
  if(n1>0)ia_note('TAC：機種（型式・派生）ごとに割り当てられる',640,620,880,GOLD,n1);
  if(n2>0){ia_note('はじめの2けたがRBI：TACを割り当てた機関を示す',640,620,880,GOLD,n2);K.callout(371,300,470,232,'RBI',GOLD,{a:n2,size:20})}
  const f=seg(u,11,11.8)*(1-seg(u,15.4,15.8));
  if(f>0){K.factory(1100,215,{s:.9,label:'製造者',a:f,t});K.link([[1050,270],[960,335]],BLUE,{k:seg(u,11.4,12.2),arrow:1,a:f});ia_note('SNR：同じTACの中で、製造者が個体ごとに付ける',640,620,900,BLUE,n3)}
  ia_ex(seg(u,.8,1.4));
},'cool');
cap(.4,6,'前の8けたがTAC。機種ごとに割り当てる、型式の番号。');cap(6.4,11.6,'そのうち先頭2けたはRBI。割り当てた機関を示す。');cap(12,17.6,'後ろの6けたがSNR。製造者が、個体ごとに付ける。');ev(1.2,'whoosh');ev(6.2,'tick');ev(9.8,'whoosh');ev(12,'tick');

// ===== 5 Luhn ①：偶数番目に印 → 2 倍 =====
scene(16,'検査のけたを計算する ①',TAG,(u,d,t)=>{K.bg('paper',t,{dim:.2});
  ia_head(u,'検査のけたを計算する');
  const D=K.digits(640,275,IA_14,[{n:14,label:'',col:IA_C}],{cell:54,gap:12,k:seg(u,.5,2),mark:IA_EVEN.filter((_,j)=>u>4+j*.5)});
  const p=seg(u,2.4,3.2);
  for(let i=0;i<14;i++)txt(String(i+1),D.cx(i),222,18,DIM,{w:700,a:p});
  txt('左から',215,222,17,DIM,{w:700,al:'right',a:p});
  IA_EVEN.forEach((i,j)=>{const e=seg(u,4+j*.5,4.4+j*.5);txt('×2',D.cx(i),355,24,GOLD,{w:900,a:e})});
  txt('2倍',215,440,18,GOLD,{w:800,al:'right',a:seg(u,8.6,9.2)});
  IA_EVEN.forEach((i,j)=>{const t0=9+j*.6,e=seg(u,t0,t0+.5),v=IA_DBL[i];
    line(D.cx(i),372,D.cx(i),414,GOLD,2.5,{a:e*.8});ia_cell(D.cx(i),440,50,46,String(v),v>9?RED:GOLD,e,{size:24})});
  ia_note('左から偶数番目の7けたを、2倍した',640,560,760,IA_C,seg(u,13.6,14.4));
  K.burst(D.cx(13),440,seg(u,12.8,13.6),RED,{r:44});
  ia_ex(seg(u,.8,1.4));
},'cool');
cap(.4,3.8,'検査のけたは、前の14けたから計算する。');cap(4.2,8.6,'左から数えて偶数番目の7けたに、2倍の印をつける。');cap(9,15.6,'印をつけたけたを、1つずつ2倍していく。');ev(4,'tick');ev(5.5,'tick');ev(7,'tick');ev(9,'blip');ev(11,'blip');ev(13,'blip');

// ===== 6 Luhn ②：10 以上は、けたの和 =====
scene(16,'検査のけたを計算する ②',TAG,(u,d,t)=>{K.bg('paper',t,{dim:.2});
  ia_head(u,'10以上は、けたの和');
  const D=K.digits(640,215,IA_14,[{n:14,label:'',col:IA_C}],{cell:46,gap:12});
  const X=i=>D.cx(i),yb=310,yc=440;
  txt('数字',275,215,17,DIM,{w:700,al:'right'});txt('2倍した値',275,yb,17,GOLD,{w:800,al:'right'});txt('寄与値',275,yc+(0),17,IA_C,{w:800,al:'right',a:seg(u,7.6,8.2)});
  IA_EVEN.forEach(i=>{const v=IA_DBL[i];ia_cell(X(i),yb,46,44,String(v),v>9?RED:GOLD,1,{size:22})});
  // 12 の二つを順に
  [7,13].forEach((i,j)=>{const t0=2.4+j*3.4,s=seg(u,t0,t0+.6)*(1-seg(u,t0+3,t0+3.4));
    if(s>0){K.spot(X(i),yb,90,.72*s);ia_cell(X(i),yb,46,44,'12',RED,1,{size:22,fill:'rgba(40,12,16,.96)'});pill('12 → 1＋2＝3',X(i),yb+52,GOLD,{size:20,a:s})}});
  // 寄与値の行（左から順に）
  IA_CON.forEach((v,i)=>{const t0=8.2+i*.34,e=seg(u,t0,t0+.4),ch=IA_DBL[i]!==null&&IA_DBL[i]>9;
    if(e>0){if(IA_DBL[i]!==null)line(X(i),yb+22,X(i),yc-24,rgba2(ch?RED:GOLD),2,{a:e*.6});
      ia_cell(X(i),yc,46,48,String(v),ch?GOLD:IA_C,e,{size:24})}});
  ia_note('2倍しなかったけたは、そのまま。これで14個の値がそろう',640,560,880,IA_C,seg(u,13.2,14));
  ia_ex(seg(u,.8,1.4));
},'cool');
cap(.4,5.8,'2倍して10以上になったら、各けたを足す。12なら1＋2で3。');cap(6,8.2,'もう1つの12も同じ。');cap(8.4,15.6,'そのままのけたと合わせて、14個の値がそろった。');ev(2.5,'tick');ev(5.9,'tick');ev(8.3,'blip');ev(11,'blip');
function rgba2(c){return c===RED?'rgba(240,117,106,.9)':'rgba(217,184,74,.9)'}

// ===== 7 Luhn ③：合計 → CD =====
scene(17,'検査のけたを計算する ③',TAG,(u,d,t)=>{K.bg('paper',t,{dim:.2});
  ia_head(u,'足して、CD を出す');
  const Xi=i=>ia_cx(i,46),yc=205,ys=268;
  txt('値',262,yc,17,IA_C,{w:800,al:'right'});txt('合計',262,ys,17,GOLD,{w:800,al:'right',a:seg(u,1,1.6)});
  IA_CON.forEach((v,i)=>{const t0=1.4+i*.34,e=seg(u,t0,t0+.35),hot=u>=t0&&u<t0+.45;
    ia_cell(Xi(i),yc,46,46,String(v),hot?GOLD:IA_C,1,{size:24});
    if(e>0)txt(String(IA_CUM[i]),Xi(i),ys,22,i===13?GOLD:INK,{w:i===13?900:700,a:e})});
  K.burst(Xi(13),ys,seg(u,6,6.8),GOLD,{r:40});
  const S=K.steps(640,395,1100,[{label:'合計',sub:'48'},{label:['10で割った','あまり'],sub:'8'},{label:'10 − 8',sub:'2'},{label:'CD',sub:'2'}],seg(u,7.2,12.4)*4,{t});
  ia_note('CDを入れた15けたの合計は50。ちょうど10の倍数になる',640,508,900,GREEN,seg(u,14.2,15));
  const D=K.digits(640,598,IA_IMEI,[{n:14,label:'TAC＋SNR',col:IA_C},{n:1,label:'CD',col:RED}],{cell:40,gap:14,k:seg(u,11.8,12.8)+seg(u,12.9,13.6),mark:u>13.2?[14]:[],markCol:RED});
  K.burst(D.cx(14),598,seg(u,13.2,14),RED,{r:46});
  ia_ex(seg(u,.8,1.4));
},'bright');
cap(.4,5.4,'14個の値を、左から順に足していく。');cap(5.8,10.2,'合計は48。10で割ったあまりは8。');cap(10.6,14.2,'10から8を引いて、CDは2。');cap(14.4,16.8,'検算も合う。');ev(2,'blip');ev(6,'ding');ev(8.8,'tick');ev(10.4,'tick');ev(12.4,'ok');ev(13.3,'ding');

// ===== 8 落とし穴：打ちまちがいは見つかる。改ざんは防げない =====
scene(14,'打ちまちがいを見つける',TAG,(u,d,t)=>{K.bg('grid',t);
  ia_head(u,'入力をまちがえたら');
  const W='001234561234662';                                      // SNR の 5 けた目を 5→6（13 けた目）
  const D=K.digits(640,215,W,[{n:8,label:'TAC',col:GOLD},{n:6,label:'SNR',col:BLUE},{n:1,label:'CD',col:RED}],{cell:50,gap:14,k:seg(u,.4,1.6)*3,mark:u>2.4?[12]:[],markCol:RED});
  K.callout(D.cx(12),170,D.cx(12)-200,125,'1けた打ちまちがえた',RED,{a:seg(u,2.4,3),size:19});
  K.link([[640,316],[640,350]],GOLD,{k:seg(u,3.4,4.2),arrow:1,a:seg(u,3.4,3.8)});
  K.node(640,392,280,70,'Luhn の計算',{icon:'gear',col:GOLD,a:seg(u,3.2,4),hit:seg(u,4.6,5.4)});
  const r=seg(u,5.4,6.2);
  K.link([[790,392],[850,392]],GOLD,{k:r,arrow:1,a:r});
  txt('計算値',925,345,18,DIM,{w:700,a:r});ia_cell(925,392,90,56,'1',IA_C,r,{size:32});
  txt('入力のCD',1115,345,18,DIM,{w:700,a:seg(u,6.2,6.8)});ia_cell(1115,392,90,56,'2',RED,seg(u,6.2,6.8),{size:32});
  txt('≠',1020,392,44,RED,{w:900,a:seg(u,6.8,7.4)});
  K.stamp('合わない',1020,478,RED,seg(u,7.4,8.2),{size:34});
  ia_note('打ちまちがいは、検査のけたで気づける',640,590,820,IA_C,seg(u,8.6,9.4)*(1-seg(u,11,11.5)));
  ia_note('ただし、改ざんや偽造は防げない',640,590,820,GOLD,seg(u,11.4,12.2));
  ia_ex(seg(u,.8,1.4));
},'tense');
cap(.4,6.2,'SNRの1けたを、打ちまちがえたとする。計算値は1。入力のCDは2。');cap(6.6,10.4,'合わないので、まちがいに気づける。');cap(10.8,13.6,'ただし、改ざんや偽造は防げない。');ev(3.4,'tick');ev(5.4,'blip');ev(7.6,'no');ev(11.4,'tick');

// ===== 9 ログの 0 の答え =====
const IA_SQ=K.seq({x0:200,x1:1080,y0:92,y1:330,rowH:96,actors:[{id:'m',label:'移動機',icon:'tcu',col:IA_C},{id:'n',label:'網',icon:'server',col:BLUE}],
  msgs:[{t:1,from:'m',to:'n',label:'IMEI（CDの位置は0）',note:'CDは、無線では送られない'}]});
scene(15,'末尾の0の正体',TAG,(u,d,t)=>{K.bg('room',t,{dim:.3});
  IA_SQ.draw(u,1,{});
  const D=K.digits(640,470,'001234561234560',[{n:14,label:'先頭の14けた',col:IA_C},{n:1,label:'15けた目',sub:'予備の0',col:RED}],{cell:50,gap:16,k:seg(u,4.4,5.8)+seg(u,6,6.6),mark:u>7?[14]:[],markCol:RED});
  ia_note('14けたから計算したCDは2。ログの0とは別',640,628,820,GOLD,seg(u,7.6,8.4)*(1-seg(u,10.6,11)));
  ia_note('ログの0は、検査のけたではなく予備の桁。異常ではない',640,628,900,GREEN,seg(u,11,11.8));
  K.burst(D.cx(14),470,seg(u,10.8,11.6),GREEN,{r:56});
  ia_ex(seg(u,.8,1.4));
},'warm');
cap(.4,6.6,'移動機は、CDを無線で送らない。送るなら、CDの位置に0を入れる。');cap(7,11.4,'だから、15けた目が0でも、それだけでは異常ではない。');cap(11.5,14.8,'正しいかは、自分で計算して確かめる。');ev(1.6,'whoosh');ev(7.8,'tick');ev(11,'ok');

// ===== 10 IMEISV =====
scene(16,'IMEISVは16けた',TAG,(u,d,t)=>{K.bg('grid',t);
  txt('IMEISV：検査のけたの代わりに、SVN',640,78,30,IA_C,{w:900,a:seg(u,0,.6)});
  K.digits(640,175,IA_IMEI,[{n:8,label:'TAC',col:GOLD},{n:6,label:'SNR',col:BLUE},{n:1,label:'CD',sub:'IMEISVには無い',col:RED}],{cell:46,gap:14,k:3,drop:[14],dropK:seg(u,2.2,3.6)});
  const D=K.digits(640,335,IA_IMEI.slice(0,14)+'00',[{n:8,label:'TAC',col:GOLD},{n:6,label:'SNR',col:BLUE},{n:2,label:'SVN',sub:'ソフト版番号',col:GREEN}],{cell:46,gap:14,k:ia_k(u,[4,4.8,5.6],.8),mask:[14,15],mark:u>6.6?[14,15]:[],markCol:GREEN});
  K.burst(D.cx(15),335,seg(u,6.6,7.4),GREEN,{r:50});
  const p=seg(u,7.4,8.2);ia_note('SVN 99は、将来用に予約されている',1000,510,440,GREEN,p);
  K.console(60,470,680,210,['> AT+CGSN=1','→ IMEI（15けた）','> AT+CGSN=2','→ IMEISV（16けた）','> AT+CGSN=3','→ SVN（2けた）'],seg(u,9,13.4)*6,{title:'モジュールへの問い合わせ（ATコマンド）',t,size:19});
  ia_note('全機種が対応しているとは限らない',1000,590,440,GOLD,seg(u,13.6,14.4));
  ia_ex(seg(u,.8,1.4),'例（架空の値。SVNは伏せ字）',1090,692);
},'cool');
cap(.4,5.8,'IMEISVは16けた。CDが消えて、SVNがつく。');cap(6,8.6,'SVNは、ソフトウェアの版の番号。');cap(8.8,15,'モジュールには、ATコマンドで問い合わせて取り出す。');ev(2.4,'dn');ev(5.2,'tick');ev(6.8,'ding');

// ===== 11 5G の PEI =====
scene(16,'5GのPEI',TAG,(u,d,t)=>{K.bg('desk',t,{dim:.2});
  const xa=300,xb=980,py=420;
  txt('PEI：端末の識別子　／　SUPI：加入者の識別子',640,78,26,INK,{w:800,a:seg(u,0,.6)});
  K.phone(xa,py,{s:1.3,label:'端末ア',a:seg(u,.2,.8)});K.phone(xb,py,{s:1.3,label:'端末イ',a:seg(u,.2,.8)});
  // SIM の位置と、いま入っている SIM
  const mv=ease(seg(u,5.2,7)),swap=seg(u,10.6,11.4);
  const q=along([[xa,py],[640,py-170],[xb,py]],mv);
  const s1x=mv<=0?xa:mv>=1?xb:q[0],s1y=mv<=0?py:mv>=1?py:q[1];
  const s1a=1-seg(u,10,10.6);
  if(u>=1)K.sim(s1x,s1y,{s:.55,a:seg(u,1,1.6)*s1a,on:1});
  if(swap>0)K.sim(xb,py,{s:.55,a:swap,on:1,col:BLUE});
  // 端末ごとの PEI（端末の札）
  ia_chip(xa,300,'PEI：ア',GOLD,seg(u,1.6,2.4),180);ia_chip(xb,300,'PEI：イ',GOLD,seg(u,1.6,2.4),180);
  // SUPI は SIM について行く
  const sx=mv>0&&mv<1?q[0]:(mv>=1?xb:xa);
  ia_chip(sx,py+150,'SUPI：①',GREEN,seg(u,2.4,3.2)*(1-seg(u,10,10.6)),180);
  ia_chip(xb,py+150,'SUPI：②',BLUE,seg(u,10.8,11.6),180);
  // 網に見える組み合わせ
  const pa=seg(u,3.4,4.2);
  txt('網に見える組み合わせ',640,128,19,DIM,{w:700,a:pa});
  const peiV=u<7.4?'ア':'イ',supV=u<10.8?'①':'②';
  ia_chip(500,178,'SUPI：'+supV,u<10.8?GREEN:BLUE,pa,200);ia_chip(780,178,'PEI：'+peiV,GOLD,pa,200);
  const c1=seg(u,7.4,8.2)*(1-seg(u,10,10.4)),c2=seg(u,11.2,12);
  if(c1>0){rr(780-110,178-30,220,60,14,{stroke:RED,lw:3.5,a:c1,glow:RED,blur:14});pill('PEIが変わった',780,232,RED,{size:19,a:c1});pill('SUPIは同じ',500,232,GREEN,{size:19,a:seg(u,8,8.6)*(1-seg(u,10,10.4))})}
  if(c2>0){rr(500-110,178-30,220,60,14,{stroke:RED,lw:3.5,a:c2,glow:RED,blur:14});pill('SUPIが変わった',500,232,RED,{size:19,a:c2});pill('PEIは同じ',780,232,GREEN,{size:19,a:seg(u,11.8,12.4)})}
  K.burst(780,178,seg(u,7.4,8.2),RED,{r:52});K.burst(500,178,seg(u,11.2,12),RED,{r:52});
  pill('ア・イ・①・② は説明用の記号',640,690,DIM,{size:15,a:seg(u,.8,1.4),w:700});
},'warm');
cap(.4,6.2,'5Gでは、端末の識別子をPEIという。加入者のSUPIとは別だ。');cap(6.6,10.4,'SIMを別の端末へ移すと、PEIだけが変わる。');cap(10.8,15.4,'同じ端末でSIMを替えると、SUPIだけが変わる。');ev(2,'tick');ev(5.4,'whoosh');ev(7.5,'no');ev(10.8,'whoosh');ev(12,'no');

// ===== 12 ほかの番号との役割のちがい =====
scene(15,'番号の役割のちがい',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.1});
  const rows=[['IMEI／IMEISV','端末・通信モジュール','製造者','モジュール交換で変わる'],['IMSI／SUPI','加入者','事業者','SIM交換で（通常）変わる'],['ICCID','SIM／eSIMプロファイル','SIMの発行者','SIM交換・切替で変わる'],['EID','eUICCチップ（32けた）','チップの製造者','チップごと交換で変わる'],['MSISDN','電話番号','事業者','運用次第'],['VIN','車両','車両メーカー','モジュール・SIMでは変わらない']];
  const r=u<11.5?Math.min(5,Math.floor((u-5.2)/1.1)):0;
  K.table(100,110,{cols:[{label:'番号',w:210,mono:true},{label:'識別する対象',w:290},{label:'採番する側',w:200},{label:'変わるのは',w:360}],rows,k:seg(u,.5,4.6)*6,rowH:62,hdrH:48,size:21,col:IA_C,hl:u>=5.2?[[r,-1,u>=11.5?GOLD:IA_C]]:[]});
  pill('この作品の主役は、一番上のIMEI',640,590,GOLD,{size:22,a:seg(u,11.8,12.6)});
  ia_note('どれも別の物。混ぜない',640,650,520,IA_C,seg(u,13,13.8));
},'cool');
cap(.4,5.4,'IMEIは端末、IMSIは加入者、ICCIDはSIMの番号。');cap(5.6,11.4,'EIDはeSIMのチップ、MSISDNは電話番号、VINは車両の番号。');cap(11.8,14.6,'どれも別の物。混ぜない。');ev(1,'tick');ev(5.4,'tick');ev(11.8,'ding');

// ===== 13 まとめ =====
scene(9,'まとめ',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});
  K.recap(u,['IMEIは15けた：TAC＋SNR＋CD','IMEISVは16けた：CDの代わりにSVN','CDはLuhnで計算。無線では送られない','PEIは端末の識別子。SUPIとは別'],{col:IA_C,t0:.6,step:1.5});
},'bright');
cap(.3,5.2,'IMEIはTAC・SNR・CD。IMEISVはSVNつき。');cap(5.4,8.9,'CDはLuhnで計算。PEIは端末の識別子。');

// ===== 14 しめ =====
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'IMEIは、端末の番号。','IMEIの解剖学'),'bright');
cap(.8,6.5,'番号の意味が分かれば、ログの0も怖くない。');ev(2,'big');
