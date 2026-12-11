// 5Gの識別子 — 5Gで、だれをどう呼ぶか（コアネットワーク講義 第17章）
// 筋：1 台のスマホが、5G の網で、名のり方・呼ばれ方を変えながら通信を始める。
const TAG=['IDENTIFIERS 5G','#8FD3A6'];
const IG='#8FD3A6';
// 例の値（架空）
const IG_SUPI='001019876543210';
const IG_SUCI=['0010101','3829104756','7150286493','9462073158'];

// 小さな補助
function ig_k(u,ts,d=1.2){let k=0;ts.forEach(t0=>{k+=seg(u,t0,t0+d)});return k}
function ig_idx(u,ts){let n=-1;ts.forEach((t0,i)=>{if(u>=t0)n=i});return n}
function ig_ex(px,py,a=1,s='例（架空の値）'){pill(s,px,py,DIM,{size:15,a,w:700})}
function ig_note(s,px,py,w,col,a=1){if(a<=0)return;rr(px-w/2,py-26,w,52,12,{fill:'rgba(8,16,30,.94)',stroke:col,lw:2.5,a,glow:col,blur:10});K.fit(s,px,py+1,w-36,21,INK,{w:700,a})}
// ビット幅に比例した、並びの帯。parts=[{label,sub,w,col}]。k：何個まで出すか
function ig_bar(px,py,parts,k,o={}){const h=o.h||64,gap=o.gap??4,tot=parts.reduce((p,q)=>p+q.w,0)+gap*(parts.length-1);let x0=px-tot/2;const out=[];
  parts.forEach((p,i)=>{const e=clamp(k-i);const cx=x0+p.w/2;out.push({x:x0,w:p.w,cx});
    if(e>0){const a=e*(o.a??1),dy=(1-e)*-18;const dim=p.dim?.4:1;
      rr(x0,py-h/2+dy,p.w,h,12,{fill:'rgba(8,16,30,.94)',stroke:p.col,lw:p.hl?4:2.5,a:a*dim,glow:p.hl?p.col:null,blur:14});
      K.fit(p.label,cx,py-(p.sub?8:0)+dy+1,p.w-14,o.size||19,p.col,{w:800,a:a*dim,min:14});
      if(p.sub)K.fit(p.sub,cx,py+16+dy,p.w-12,14,INK,{w:500,a:a*dim,min:14})}
    x0+=p.w+gap});
  return out}
// 角かっこ（上か下）。x0〜x1 の間に text
function ig_brace(x0,x1,y,up,s,col,a){if(a<=0)return;const d=up?-1:1;
  path([[x0,y],[x0,y+d*10],[x1,y+d*10],[x1,y]],1,col,2.5,{a,glow:col});
  K.fit(s,(x0+x1)/2,y+d*34,Math.max(x1-x0,240),19,col,{w:800,a,min:15})}

// ============================================================ 1 題
scene(6,'',TAG,(u,d,t)=>{K.bg('grid',t);const a=seg(u,.4,1.2);
  title('5Gの識別子','5Gで、だれをどう呼ぶか',a,{y:200,size:84});
  K.phone(640,440,{s:1.5,a:seg(u,.6,1.4),bars:4});
  [['SUPI',240,GOLD],['SUCI',440,TEAL],['5G-GUTI',640,BLUE],['S-NSSAI',840,GREEN],['DNN',1040,'#F2A65A']].forEach((n,i)=>{const e=seg(u,1.4+i*.35,2.1+i*.35);
    K.link([[640,500],[n[1],585]],n[2],{k:e,a:e*.6});
    rr(n[1]-80,590,160,50,12,{fill:'rgba(8,16,30,.95)',stroke:n[2],lw:2.5,a:e,glow:n[2],blur:10});K.fit(n[0],n[1],616,136,22,n[2],{w:900,a:e})});
},'bright');
cap(1,5.6,'5Gでは、1台のスマホが、いくつもの名前で呼ばれる。');ev(.8,'ding');ev(2,'tick');ev(3,'tick');

// ============================================================ 2 つかみ：4Gの困りごと
scene(15,'名のると、追われる',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.15});
  const A=seg(u,.2,.8);
  // 上の道：4G
  pill('4G',70,215,GOLD,{size:24,a:A});
  K.phone(190,215,{s:.8,a:A,bars:3});K.cell(1010,215,{s:.9,a:A,col:RED,label:'基地局のふり',sub:'にせの装置'});
  K.link([[260,215],[930,215]],GOLD,{k:seg(u,.6,1.4),a:A*.6,dim:1});
  const p1=seg(u,1.4,4);if(p1>0&&p1<1)packet([[260,215],[930,215]],p1,'IMSI（平文）',GOLD,{size:19});
  const e1=seg(u,4,4.8);if(e1>0){K.burst(1010,215,e1,RED,{r:60});K.eye(1140,215,{s:.8,col:RED,a:e1,look:-1});pill('足どりを追われる',1010,320,RED,{size:19,a:seg(u,4.4,5)})}
  // 下の道：5G
  const B=seg(u,8,8.6);
  pill('5G',70,470,IG,{size:24,a:B});
  K.phone(190,470,{s:.8,a:B,bars:3});K.cell(1010,470,{s:.9,a:B,col:RED,label:'基地局のふり',sub:'にせの装置'});
  K.link([[260,470],[930,470]],IG,{k:seg(u,8.2,8.8),a:B*.6,dim:1});
  const p2=seg(u,8.8,11.4);if(p2>0&&p2<1)packet([[260,470],[930,470]],p2,'SUCI',IG,{size:19});
  const e2=seg(u,11.4,12.2);if(e2>0){K.eye(1140,470,{s:.8,col:DIM,a:e2,look:-1});K.cross(1140,470,40,RED,e2);pill('MSIN は読めない',1010,575,IG,{size:19,a:seg(u,11.8,12.4)})}
  ig_note('5G は、永続の識別子を平文で送らないことを標準にした',640,650,900,IG,seg(u,12.6,13.4));
},'tense');
cap(.4,5.6,'4Gでは、IMSIを平文で送る場面があった。');cap(5.8,10.6,'基地局のふりをする装置に拾われると、追跡される。');cap(10.8,14.8,'5Gは、平文では送らない。');ev(1.6,'whoosh');ev(4,'alarm');ev(9,'whoosh');ev(11.6,'ok');

// ============================================================ 3 SUCI の解剖
scene(16,'SUPI から SUCI を作る',TAG,(u,d,t)=>{K.bg('paper',t,{dim:.2});
  txt('SUPI',130,135,30,GOLD,{w:900,al:'left',a:seg(u,.2,.8)});txt('網の内部の恒久の名前',130,169,17,INK,{w:600,al:'left',a:seg(u,.2,.8)});ig_ex(130,199,seg(u,.4,1));
  K.digits(740,145,IG_SUPI,[{n:3,label:'MCC',col:GOLD},{n:2,label:'MNC',col:GOLD},{n:10,label:'MSIN',col:RED}],{cell:36,gap:12,k:ig_k(u,[.6,1.1,1.6],.8)});
  const ar=seg(u,3.2,4);K.link([[740,245],[740,300]],RED,{k:ar,arrow:1,a:ar});pill('MSIN だけ暗号化',960,272,RED,{size:19,a:seg(u,3.6,4.2)});
  txt('SUCI',130,345,30,TEAL,{w:900,al:'left',a:seg(u,3.6,4.2)});txt('空中に出す名前',130,379,17,INK,{w:600,al:'left',a:seg(u,3.6,4.2)});
  const T=[4.2,5,6.4,7.6,8.8];
  K.digits(740,360,IG_SUCI[0]+IG_SUCI[1],[{n:3,label:'MCC',sub:'平文',col:GOLD},{n:2,label:'MNC',sub:'平文',col:GOLD},{n:1,label:'RI',sub:'送り先の印',col:BLUE},{n:1,label:'方式ID',sub:'隠し方',col:TEAL},{n:10,label:'MSIN',sub:'暗号化ずみ',col:RED}],{cell:40,gap:12,k:ig_k(u,T,.9),mask:[7,8,9,10,11,12,13,14,15,16]});
  const i=ig_idx(u,T),N=['','MCC・MNC は平文のまま。送り先を決めるのに要る','Routing Indicator：ホーム網のどのグループへ回すか','Protection Scheme ID：どの方式で隠したか','MSIN の部分だけが、ホーム網の公開鍵で暗号化される'];
  const fade=1-seg(u,12.2,12.8);
  if(i>=1)ig_note(N[Math.min(i,4)===1?1:i],640,590,880,[GOLD,GOLD,BLUE,TEAL,RED][i],seg(u,T[i],T[i]+.6)*fade);
  const f=seg(u,12.6,13.4);if(f>0){txt('ECIES',640,598,26,TEAL,{w:900,a:f});pill('Profile A：Curve25519',410,650,TEAL,{size:21,a:seg(u,13,13.6)});pill('Profile B：secp256r1',870,650,TEAL,{size:21,a:seg(u,13.6,14.2)})}
  ig_ex(1130,690,seg(u,1,1.6),'数字は説明用の例');
},'cool');
cap(.4,3.6,'SUPIは、網の内部で使う恒久の名前。');cap(3.8,8.4,'MCCとMNCは平文。送り先を決めるのに要る。');cap(8.6,12.4,'MSINだけ公開鍵で暗号化し、SUCIにする。');cap(12.6,16,'ECIESという方式で暗号化する。');ev(1.6,'tick');ev(3.4,'dn');ev(4.3,'tick');ev(8.9,'ok');ev(12.8,'ding');

// ============================================================ 4 だれが、どこで復号するか
scene(16,'ホーム網だけが読める',TAG,(u,d,t)=>{K.bg('world',t,{dim:.3});
  K.zone(190,120,430,470,'サービング網（いまいる網）',BLUE,{a:seg(u,.2,.8)});
  K.zone(680,120,550,470,'ホーム網（契約している網）',IG,{a:seg(u,.2,.8)});
  K.phone(90,360,{s:.9,a:seg(u,.2,.8),bars:4});
  K.node(400,300,220,70,'AMF',{icon:'operator',col:BLUE,sub:'登録の係',a:seg(u,.4,1)});
  K.node(400,480,220,70,'NRF',{icon:'db',col:BLUE,sub:'居場所の案内',a:seg(u,.4,1)});
  K.node(920,260,220,70,'AUSF',{icon:'shield',col:IG,sub:'認証の係',a:seg(u,.4,1)});
  K.node(1080,470,220,76,'UDM',{icon:'safe',col:IG,sub:'中に SIDF',a:seg(u,.4,1),hit:seg(u,9.6,10.4)});
  // 1 SUCI が AMF へ
  const l1=[[150,360],[290,320]];K.link(l1,TEAL,{k:seg(u,.8,1.6),arrow:1});if(u>1.6)packet([[150,360],[290,320]],seg(u,1.2,2.4),'SUCI',TEAL,{size:17});
  // 2 MCC/MNC → ホーム網へ
  const l2=[[510,280],[810,280]];K.link(l2,GOLD,{k:seg(u,7.6,8.6),arrow:1,a:seg(u,7.6,8)});pill('認証要求',660,238,GOLD,{size:18,a:seg(u,8,8.6)});pill('MCC・MNC で行き先を決める',560,196,GOLD,{size:17,a:seg(u,3,3.6)*(1-seg(u,6,6.5))});
  // 3 RI で AUSF を探す
  const l3=[[400,336],[400,444]];K.link(l3,BLUE,{k:seg(u,6,7),arrow:1,a:seg(u,6,6.4)});pill('AUSF を探す',500,392,BLUE,{size:18,a:seg(u,6.6,7.2)});pill('Routing Indicator を使う',250,392,BLUE,{size:17,a:seg(u,6.8,7.4)});
  // 4 SIDF が復号
  const dc=seg(u,9,10);if(dc>0){K.link([[1010,296],[1070,430]],IG,{k:dc,a:dc*.7});lockIcon(1080,385,34,GOLD,dc);pill('秘密鍵で復号',1080,545,GOLD,{size:19,a:seg(u,9.8,10.4)});pill('SUPI',1190,385,GOLD,{size:20,a:seg(u,10.2,10.8)})}
  const q=seg(u,10.8,11.4);if(q>0){pill('SUPI は知らないまま',400,230,BLUE,{size:18,a:q});}
  // 5 つまずき
  const m=seg(u,12.2,13);if(m>0){K.cross(400,392,46,RED,m);K.stamp('認証の前で止まる',640,565,RED,seg(u,13,13.8),{size:30,a:1})}
  if(m>0)pill('設定のちがい',640,520,RED,{size:19,a:m});
},'tense');
cap(.4,5.6,'サービング網は、平文のMCCとMNCから、行き先を決める。');cap(5.8,9.4,'RIは、認証の係AUSFを探す手がかり。');cap(9.6,12.4,'復号は、ホーム網のSIDFだけ。');cap(12.6,16,'RIの設定がずれると、認証の前で止まる。');ev(1.4,'tick');ev(6.2,'whoosh');ev(7.8,'whoosh');ev(9.6,'ok');ev(13.2,'no');

// ============================================================ 5 SUCI は毎回かわる / ヌルスキーム
scene(17,'落とし穴：同じ SUCI は探せない',TAG,(u,d,t)=>{K.bg('grid',t);
  if(u<11){
  K.phone(110,250,{s:1,a:seg(u,.2,.8),bars:4,label:'同じスマホ'});
  const ys=[150,260,370];
  [0,1,2].forEach(i=>{const e=seg(u,.8+i*1.4,1.6+i*1.4);
    txt(['1回目','2回目','3回目'][i],270,ys[i],20,DIM,{w:700,a:e});
    K.digits(640,ys[i],IG_SUCI[0]+IG_SUCI[i+1],[{n:7,col:GOLD},{n:10,col:RED}],{cell:36,gap:12,k:e*2});
    K.link([[170,250],[225,ys[i]]],TEAL,{k:e,a:e*.5,dim:1})});
  ig_ex(640,432,seg(u,2,2.6),'暗号の部分は、毎回ちがう（例・架空）');
  const s1=seg(u,5.4,6.2);if(s1>0){K.loupe(1090,215,{s:1.2,a:s1,label:'同じ SUCI を探す'});K.cross(1100,205,44,RED,seg(u,7,7.6));pill('見つからない',1090,330,RED,{size:19,a:seg(u,7.2,7.8)})}
  const w=seg(u,8.4,9.2);if(w>0){txt('追うなら',640,495,22,GREEN,{w:900,a:w});
    [['5G-GUTI',340],['UE NGAP ID',640],['SUPI（認証後）',940]].forEach((n,i)=>{const e=seg(u,8.8+i*.5,9.4+i*.5);pill(n[0],n[1],560,GREEN,{size:21,a:e});check(n[1],610,22,GREEN,e)})}
  }else{
  const nu=seg(u,11.2,12);
  txt('ヌルスキーム（方式ID が 0）',640,170,32,RED,{w:900,a:nu});
  K.phone(150,330,{s:1,a:nu,bars:4});
  K.digits(700,330,'0010100'+'9876543210',[{n:3,label:'MCC',col:GOLD},{n:2,label:'MNC',col:GOLD},{n:2,label:'RI・方式ID',col:BLUE},{n:10,label:'MSIN は平文',sub:'暗号化されない',col:RED}],{cell:40,gap:12,k:ig_k(u,[12,12.4,12.8,13.2],.7),a:nu});
  ig_ex(700,250,nu,'数字は説明用の例');
  ig_note('商用の運用では、ヌルスキームの SUCI が流れていないか確認する',640,560,960,RED,seg(u,14.6,15.4));
  K.burst(940,330,seg(u,13.4,14.2),RED,{r:60})}
},'tense');
cap(.4,5,'暗号の部分は、毎回ちがう値になる。');cap(5.4,10.8,'ログで、同じSUCIを探しても、見つからない。');cap(11.4,14.6,'方式IDが0なら、暗号化されない。');cap(14.8,17,'流れていないか確かめる。');ev(1,'tick');ev(2.4,'tick');ev(3.8,'tick');ev(7.3,'no');ev(9,'ok');ev(12,'alarm');

// ============================================================ 6 5G-GUTI の割り当て
scene(15,'網が名札を渡す：5G-GUTI',TAG,(u,d,t)=>{K.bg('room',t,{dim:.35});
  const S=K.seq({x0:60,x1:760,y0:110,y1:660,num:true,actors:[{id:'u',label:'端末',icon:'phone',col:TEAL},{id:'a',label:'AMF',sub:'登録の係',icon:'operator',col:BLUE}],
    msgs:[{t:1,from:'u',to:'a',label:'Registration Request',note:'SUCI で名のる'},{t:3.2,from:'a',to:'a',label:'5G-GUTI を割り当てる'},{t:5,from:'a',to:'u',label:'Registration Accept',note:'5G-GUTI を通知',dash:true},{t:7,from:'u',to:'a',label:'Registration Complete',note:'受け取りを返す'},{t:10,from:'a',to:'u',label:'UE Configuration Update',note:'付け替えたいとき',dash:true}]});
  S.draw(u,1,{});
  const c=seg(u,3.6,4.4);
  if(c>0){const sw=seg(u,10.4,11.2);
    rr(830,200,380,240,18,{fill:'rgba(8,16,30,.94)',stroke:BLUE,lw:3,a:c,glow:BLUE,blur:16});
    txt('5G-GUTI',1020,238,28,BLUE,{w:900,a:c});txt('AMF が渡す一時の名札',1020,272,18,INK,{w:600,a:c});
    ig_bar(1020,340,[{label:'GUAMI',sub:'どの AMF か',w:170,col:GOLD},{label:'5G-TMSI',sub:'UE 番号',w:170,col:TEAL}],2*c,{a:1,size:19});
    txt('以後の NAS で使う',1020,408,17,GREEN,{w:700,a:seg(u,6.4,7.2)});
    if(sw>0){K.burst(1020,340,sw,GOLD,{r:70});pill('新しい名札に',1020,480,GOLD,{size:20,a:sw})}}
  K.lower('一時の名前','AMF が決めて、渡す',seg(u,.4,1));
},'cool');
cap(.4,5,'登録の最初は、SUCIで名のる。');cap(5.2,9.4,'AMFは、一時の名札5G-GUTIを渡す。');cap(9.6,14.8,'名札は、AMFが付け替えることもできる。');ev(1,'tick');ev(3.2,'ok');ev(5.2,'whoosh');ev(7.2,'tick');ev(10.2,'up');

// ============================================================ 7 5G-GUTI の中身
scene(13,'5G-GUTI の中身',TAG,(u,d,t)=>{K.bg('paper',t,{dim:.2});
  txt('5G-GUTI',640,115,32,BLUE,{w:900,a:seg(u,.2,.8)});ig_ex(640,155,seg(u,.4,1),'帯の幅は説明用');
  const P=[{label:'MCC',w:110,col:GOLD},{label:'MNC',w:110,col:GOLD},{label:'Region ID',sub:'8 ビット',w:176,col:BLUE},{label:'Set ID',sub:'10 ビット',w:220,col:BLUE},{label:'Pointer',sub:'6 ビット',w:132,col:BLUE},{label:'5G-TMSI',sub:'AMF 内の UE 番号',w:270,col:TEAL}];
  const sp=seg(u,8,8.8)*(1-seg(u,11,11.6));
  const B=ig_bar(640,330,P.map((p,i)=>Object.assign({},p,{dim:sp>0&&i<2?0:0})),ig_k(u,[.8,1.3,2.2,3,3.8,5],.6),{size:22,h:84});
  const g=seg(u,5,5.8);if(B.length>=5)ig_brace(B[0].x,B[4].x+B[4].w,276,1,'GUAMI ＝ どの AMF か',GOLD,g);
  const f=seg(u,6,6.8);ig_brace(B[2].x,B[4].x+B[4].w,392,0,'AMF Identifier',BLUE,f);
  const tm=seg(u,6.8,7.6);ig_brace(B[5].x,B[5].x+B[5].w,392,0,'その AMF の中の UE 番号',TEAL,tm*(1-seg(u,9,9.4)));
  const c4=seg(u,9.6,10.4);if(c4>0){rr(240,480,800,110,16,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:2.5,a:c4,glow:GOLD,blur:12});
    txt('4G の GUTI ＝ GUMMEI ＋ M-TMSI',640,512,22,INK,{w:700,a:c4});txt('GUMMEI が GUAMI に近い。役割は似ている',640,552,20,GOLD,{w:800,a:seg(u,10.2,10.8)})}
},'cool');
cap(.4,4.6,'5G-GUTIは、GUAMIと5G-TMSI。');cap(4.8,9.2,'前半は、どのAMFか。後ろは、その中の番号。');cap(9.4,12.8,'GUAMIは、4GのGUMMEIに近い。');ev(.9,'tick');ev(2.3,'tick');ev(3.1,'tick');ev(3.9,'tick');ev(5.1,'ok');

// ============================================================ 8 次の登録：名札を見せる
scene(15,'次の登録：名札を見せる',TAG,(u,d,t)=>{K.bg('grid',t);
  const S=K.seq({x0:60,x1:1220,y0:96,y1:680,num:true,actors:[{id:'u',label:'端末',icon:'phone',col:TEAL},{id:'g',label:'gNB',sub:'基地局',icon:'cell',col:BLUE},{id:'a',label:'AMF',sub:'登録の係',icon:'operator',col:GOLD}],
    msgs:[{t:.8,from:'u',to:'g',label:'RRC で GUAMI を通知',note:'前回の AMF の名'},{t:2.6,from:'g',to:'g',label:'前と同じ AMF を選ぶ'},{t:4.2,from:'u',to:'a',label:'Registration Request',note:'5G-GUTI を入れる'},
          {t:6.4,from:'a',to:'a',label:'名札の記録が無い'},{t:8,from:'a',to:'u',label:'Identity Request',note:'SUCI を求める',dash:true},{t:9.8,from:'u',to:'a',label:'SUCI を返す'},{t:11.4,from:'a',to:'a',label:'通常の初回登録へ'}]});
  S.draw(u,1,{});
  const c=seg(u,6.4,7.2);if(c>0){pill('UE コンテキストが無いとき',S.ax('a')-10,S.my(3)-52,RED,{size:16,a:c})}
},'cool');
cap(.4,4.2,'次からは、前の名札の一部を見せる。');cap(4.4,8,'基地局は、同じAMFを選べる。');cap(8.2,11.8,'AMFが覚えていなければ、SUCIを求め直す。');cap(12,14.8,'そして、初回と同じ登録になる。');ev(.9,'whoosh');ev(2.8,'ok');ev(4.4,'whoosh');ev(6.5,'no');ev(8.2,'whoosh');ev(9.9,'whoosh');

// ============================================================ 9 5G-S-TMSI とページング
scene(16,'5G-S-TMSI：短い名札',TAG,(u,d,t)=>{K.bg('night',t,{ground:false});
  txt('5G-GUTI',130,120,22,BLUE,{w:900,a:seg(u,.2,.8)});ig_ex(1130,120,seg(u,.4,1),'帯の幅は説明用');
  const P=[{label:'MCC・MNC・Region ID',w:230,col:DIM,dim:1},{label:'Set ID',sub:'10 ビット',w:150,col:BLUE},{label:'Pointer',sub:'6 ビット',w:120,col:BLUE},{label:'5G-TMSI',w:230,col:TEAL}];
  const B=ig_bar(640,170,P,4*seg(u,.4,2),{size:18,h:60});
  const dn=ease(seg(u,3.2,4.6));
  if(dn>0){const q=[1,2,3];q.forEach(i=>{const cx=B[i].cx;K.link([[cx,206],[cx,206+(280-206)*dn]],i===3?TEAL:BLUE,{k:1,a:dn*.5,dim:1})});
    ig_bar(640,300,[{label:'Set ID',w:150,col:BLUE},{label:'Pointer',w:120,col:BLUE},{label:'5G-TMSI',w:230,col:TEAL}],3*dn,{size:18,h:60});
    ig_brace(640-250,640+250,330,0,'5G-S-TMSI ＝ 48 ビット',GREEN,seg(u,4.6,5.4))}
  // ページング
  K.cell(640,545,{s:.9,a:seg(u,5.6,6.2),label:'gNB'});
  const pg=seg(u,6.2,7);
  [[250,'a'],[470,'b'],[810,'c'],[1030,'d']].forEach((p,i)=>{K.phone(p[0],545,{s:.65,a:seg(u,5.6,6.2),bars:3,on:i===2?1:.6})});
  if(pg>0){K.rings(640,545,t,GREEN,{n:3,max:200,a:pg*.8,clip:[590,505,100,80]});pill('5G-S-TMSI',640,455,GREEN,{size:22,a:pg});pill('呼び出し（ページング）',640,415,GOLD,{size:18,a:pg})}
  const hit=seg(u,8,8.8);if(hit>0){K.burst(810,545,hit,GREEN,{r:50});pill('私だ',810,492,GREEN,{size:18,a:hit})}
  // 落とし穴
  const tr=seg(u,10.6,11.4);if(tr>0){rr(930,240,300,160,14,{fill:'rgba(8,16,30,.95)',stroke:RED,lw:2.5,a:tr,glow:RED,blur:10});txt('5G-GUTI で検索',1080,272,19,INK,{w:700,a:tr});K.cross(1080,322,34,RED,seg(u,11.6,12.2));txt('見つからない',1080,372,19,RED,{w:800,a:seg(u,12,12.6)})}
  const ok=seg(u,12.8,13.6);if(ok>0){ig_note('Set ID・Pointer・5G-TMSI で突き合わせる',640,665,780,GREEN,ok)}
},'cool');
cap(.4,5.4,'無線は貴重。呼び出しや接続の確立には、短い形を使う。');cap(5.6,9.2,'ページングに載るのは、5G-S-TMSI。');cap(9.6,12.6,'5G-GUTIで探しても無い。');cap(12.8,16,'三つの部品で、突き合わせる。');ev(1,'tick');ev(4.4,'whoosh');ev(6.4,'ping');ev(8.2,'ok');ev(11.8,'no');ev(13,'ok');

// ============================================================ 10 S-NSSAI と DNN
scene(15,'どこへ、どのスライスで',TAG,(u,d,t)=>{K.bg('grid',t);
  txt('S-NSSAI',330,115,28,GREEN,{w:900,a:seg(u,.2,.8)});txt('スライスの識別',330,150,18,INK,{w:600,a:seg(u,.2,.8)});
  ig_bar(330,225,[{label:'SST',sub:'種類・8 ビット',w:210,col:GREEN},{label:'SD',sub:'区別・24 ビット（任意）',w:300,col:BLUE}],2*seg(u,.8,2.4),{size:21,h:74});
  const nn=seg(u,3,3.8);
  pill('Requested：UE が要求',330,320,GOLD,{size:17,a:nn});pill('Allowed：網が許可',330,362,GREEN,{size:17,a:seg(u,3.6,4.2)});
  txt('DNN',980,115,28,'#F2A65A',{w:900,a:seg(u,2.4,3)});txt('接続先の名前（4G の APN に当たる）',980,150,18,INK,{w:600,a:seg(u,2.4,3)});
  const dn=seg(u,2.8,3.6);rr(830,195,300,60,14,{fill:'rgba(8,16,30,.94)',stroke:'#F2A65A',lw:2.5,a:dn,glow:'#F2A65A',blur:10});K.mtxt('internet',980,226,26,'#F2A65A',{a:dn});ig_ex(980,285,dn,'例');
  // 組で SMF・UPF を選ぶ
  const pr=seg(u,5.8,6.8);
  if(pr>0){K.link([[330,385],[330,443],[520,443]],GREEN,{k:pr,a:pr*.7});K.link([[980,308],[980,443],[760,443]],'#F2A65A',{k:pr,a:pr*.7});
    rr(520,418,240,50,25,{fill:'rgba(6,12,24,.95)',stroke:GOLD,lw:3,a:pr,glow:GOLD,blur:14});txt('この 2 つの組',640,444,22,GOLD,{w:900,a:pr})}
  K.phone(110,540,{s:.8,a:seg(u,6.4,7),bars:4});
  K.node(430,540,200,70,'AMF',{icon:'operator',col:BLUE,sub:'登録の係',a:seg(u,6.4,7)});
  K.node(720,540,200,70,'SMF',{icon:'gear',col:GREEN,sub:'セッションの係',a:seg(u,7.2,7.8)});
  K.node(1010,540,200,70,'UPF',{icon:'router',col:'#F2A65A',sub:'データの係',a:seg(u,8,8.6),hit:seg(u,10.4,11.2)});
  K.link([[170,540],[330,540]],TEAL,{k:seg(u,6.6,7.4),arrow:1});
  K.link([[530,540],[620,540]],BLUE,{k:seg(u,8.6,9.4),arrow:1});pill('SMF を選ぶ',575,500,BLUE,{size:16,a:seg(u,9,9.6)});
  K.link([[820,540],[910,540]],GREEN,{k:seg(u,10,10.8),arrow:1});pill('UPF を選ぶ',865,500,GREEN,{size:16,a:seg(u,10.4,11)});
},'cool');
cap(.4,5,'S-NSSAIは、スライスの識別。DNNは、接続先の名前。');cap(5.6,9.6,'この組で、どのスライスの、どの接続先かを表す。');cap(9.8,14.8,'AMFがSMFを、SMFがUPFを選ぶ手がかりになる。');ev(1,'tick');ev(2,'tick');ev(3,'ok');ev(6,'whoosh');ev(8.8,'ping');ev(10.6,'ping');

// ============================================================ 11 PDU Session ID と QFI・5QI
scene(15,'セッションと、流れの番号',TAG,(u,d,t)=>{K.bg('grid',t);
  // 上：割り当て側のちがい
  txt('4G',90,125,26,GOLD,{w:900,a:seg(u,.2,.8)});txt('5G',90,245,26,IG,{w:900,a:seg(u,2.4,3)});
  K.phone(240,125,{s:.55,a:seg(u,.2,.8),bars:4});K.node(920,125,160,60,'MME',{col:GOLD,a:seg(u,.2,.8)});
  K.link([[870,125],[320,125]],GOLD,{k:seg(u,.8,1.8),arrow:1});pill('EBI を割り当てる',595,92,GOLD,{size:18,a:seg(u,1.4,2)});
  K.phone(240,245,{s:.55,a:seg(u,2.4,3),bars:4});K.node(920,245,160,60,'網',{col:IG,a:seg(u,2.4,3)});
  K.link([[320,245],[840,245]],IG,{k:seg(u,3,4),arrow:1});pill('PDU Session Establishment Request に ID を入れる',595,212,IG,{size:17,a:seg(u,3.6,4.2)});
  pill('PDU Session ID：UE が決める（1〜15）',595,290,GREEN,{size:19,a:seg(u,4.4,5)});
  // 下：セッションの中の流れ
  const sA=seg(u,6,6.8);
  if(sA>0){rr(260,380,760,210,30,{fill:'rgba(8,16,30,.9)',stroke:IG,lw:3,a:sA,glow:IG,blur:14});
    txt('PDU セッション',640,410,20,IG,{w:800,a:sA});
    K.phone(150,485,{s:.7,a:sA,bars:4});K.cloud(1130,485,{s:.7,a:sA,label:'外部網'});
    const L=[[460,'①',TEAL,'5QI：特性'],[485,'②',GOLD,'5QI：特性'],[510,'③',BLUE,'5QI：特性']];
    L.forEach((l,i)=>{const e=seg(u,7+i*.9,7.8+i*.9);if(e>0){const y=455+i*30;line(290,y,990,y,l[2],4,{a:e*.55});K.flowDots([[290,y],[990,y]],t,l[2],{n:5,a:e,speed:.2+i*.04});
      rr(300,y-13,150,26,13,{fill:'rgba(6,12,24,.95)',stroke:l[2],lw:2,a:e});txt('QFI '+l[1],375,y+1,16,l[2],{w:800,a:e})}})}
  const q=seg(u,10.4,11.2);if(q>0){pill('QFI ＝ フローの番号（0〜63）',640,620,TEAL,{size:19,a:q});pill('5QI ＝ 特性の番号（4G の QCI）',640,660,GOLD,{size:19,a:seg(u,11.4,12)})}
  const g=seg(u,12.4,13.2);if(g>0){pill('N3 の GTP-U の拡張ヘッダに入る',1030,640,DIM,{size:15,a:g});}
},'cool');
cap(.4,4.2,'4GのEBIは、MMEが割り当てる。');cap(4.4,9.4,'5GのPDU Session IDは、UEが決めて入れる。');cap(9.6,12.6,'QFIで、流れを区別する。');cap(12.8,15,'くわしくは第20章。');ev(1,'whoosh');ev(3.2,'whoosh');ev(7.2,'tick');ev(8,'tick');ev(8.9,'tick');

// ============================================================ 12 落とし穴：NGAP ID は UE の ID ではない
scene(15,'落とし穴：接続ごとの番号',TAG,(u,d,t)=>{K.bg('room',t,{dim:.3});
  K.phone(120,170,{s:.8,a:seg(u,.2,.8),bars:4,label:'端末'});K.cell(560,170,{s:.8,a:seg(u,.2,.8),label:'gNB',col:BLUE});K.server(1000,170,{s:.8,a:seg(u,.2,.8),label:'AMF',t});
  const c1=seg(u,.8,1.6)*(1-seg(u,5,5.6)),c2=seg(u,7.4,8.2);
  K.link([[190,170],[490,170]],TEAL,{k:1,a:.2,dim:1});K.link([[630,170],[930,170]],BLUE,{k:1,a:.2,dim:1});
  const on=Math.max(c1,c2);if(on>0){K.link([[190,170],[490,170]],TEAL,{k:1,a:on});K.link([[630,170],[930,170]],BLUE,{k:1,a:on});K.flowDots([[190,170],[490,170],[630,170],[930,170]],t,GOLD2,{n:5,a:on})}
  pill('N2',780,135,BLUE,{size:17,a:seg(u,.4,1)});
  const hx=seg(u,5,5.8)*(1-seg(u,7,7.4));if(hx>0)pill('いったん切れる',640,250,DIM,{size:18,a:hx});
  const k=seg(u,1.2,3)*3+seg(u,8.4,10)*3;
  K.table(150,300,{cols:[{label:'識別子',w:330},{label:'1回目の接続',w:250,al:'c',mono:true},{label:'つなぎ直したあと',w:300,al:'c',mono:true}],
    rows:[['5G-GUTI',{s:'同じ',col:GREEN},u<8.4?'':{s:'同じ',col:GREEN}],['AMF UE NGAP ID','①',u<8.4?'':{s:'②',col:RED}],['RAN UE NGAP ID','Ⓐ',u<8.4?'':{s:'Ⓑ',col:RED}]],
    k:seg(u,1.2,3.4)*3,hl:u<8.4?[]:[[1,2,RED],[2,2,RED]],rowH:56,size:20,col:IG});
  ig_ex(1130,345,seg(u,2,2.6),'値は説明用の例');
  const w=seg(u,10.6,11.4);if(w>0){ig_note('NGAP ID は、接続ごとの番号。UE の ID とみなさない',640,560,900,RED,w)}
  const tt=seg(u,12.2,13);if(tt>0){pill('N3 の TEID・N4 の F-SEID は、トンネルの受け手が決める番号',640,630,GOLD,{size:18,a:tt})}
},'tense');
cap(.4,5,'接続の間は、二つのNGAP IDで追える。');cap(5.6,10.2,'つなぎ直すと、番号は変わる。5G-GUTIは同じ。');cap(10.6,15,'NGAP IDを、UEのIDと思い込まない。');ev(1,'ping');ev(2.4,'tick');ev(8.6,'whoosh');ev(9.6,'no');ev(10.8,'alarm');

// ============================================================ 13 まとめ
scene(9,'まとめ',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});
  K.recap(u,['空中では、SUPI を隠して SUCI を使う','AMF が渡す 5G-GUTI が、一時の名札','接続先は S-NSSAI と DNN で表す','PDU Session ID と QFI で、流れを区別する'],{col:IG,t0:.8,step:1.6});
},'bright');
cap(.4,5.2,'隠す名前、一時の名前、接続先の名前。');cap(5.4,8.9,'見分ける軸は、役割で整理できる。');

// ============================================================ 14 しめ
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'名前は、役割で見分ける。','5Gの識別子'),'bright');
cap(.8,6.5,'だれを、どこで、どう呼ぶか。それが5Gの識別子だ。');ev(2,'big');
