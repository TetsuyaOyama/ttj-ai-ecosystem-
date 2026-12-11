// 5Gの認証とセキュリティ — たしかめ合い、鍵を分ける（コアネットワーク講義 第22章）
// 筋：訪問先の網に着いた 1 台のクルマ（UE）が登録する。番号を隠して送り、ホーム網が最終確認し、鍵を分けていく。
const TAG=['AUTH 5G','#8FD3A6'];
const A5='#8FD3A6';
const A5C={ue:TEAL,amf:GOLD,ausf:'#B79CF2',udm:'#F28FB3',gnb:BLUE,nrf:'#9FB3D9'};

// 決まった（架空の）暗号文字列。seed が変わると別の値になる
function a5_hex(seed,n){const h='0123456789abcdef';let s='';for(let i=0;i<n;i++){s+=h[Math.floor(rnd(seed*37+i*5.3)*16)];if(i%2===1&&i<n-1)s+=' '}return s}
// 小さな箱（中心 px,py）
function a5_box(px,py,w,h,s,col,a,sz,tc){rr(px-w/2,py-h/2,w,h,10,{fill:'rgba(8,16,30,.94)',stroke:col,lw:2.5,a});K.fit(s,px,py+1,w-18,sz||18,tc||INK,{w:700,a})}
// 右下の注記
function a5_note(s,a){txt(s,1240,702,14,DIM,{al:'right',a})}
// SUPI の 3 つの部品の中心 x と幅
const A5X=[349,585,876],A5W=[190,250,300];

// ============================================================ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('night',t);
  K.tcu(250,470,{s:1.3,a:seg(u,.2,.8)});K.cell(640,470,{s:1.3,a:seg(u,.4,1)});K.shield(1030,470,{s:1.3,mark:'lock',col:A5,a:seg(u,.6,1.2)});
  K.link([[330,470],[560,470]],A5,{k:seg(u,1.6,3),arrow:1});K.link([[720,470],[940,470]],A5,{k:seg(u,2.4,3.8),arrow:1});
  K.flowDots([[330,470],[560,470],[720,470],[940,470]],t,GOLD2,{n:7,a:seg(u,3.8,4.4)});
  title('5Gの認証とセキュリティ','たしかめ合い、鍵を分ける',seg(u,.4,1.4),{y:210,size:68,k:'コアネットワーク講義 第22章',kc:A5})},'deep');
cap(.6,5.8,'5Gは、認証と守り方を、4Gからどう変えたか。');ev(.5,'ping');ev(3,'whoosh');

// ============================================================ 2. つかみ：4G の認証に、3 つ足した
scene(14,'4Gの認証に、5Gは3つ足した',TAG,(u,d,t)=>{K.bg('world',t,{dim:.35});
  const a1=seg(u,.2,.8);
  K.zone(430,215,330,300,'訪問先の網',TEAL,{a:a1,fill:'rgba(95,200,200,.05)'});
  K.zone(790,215,450,300,'ホーム網',BLUE,{a:a1,fill:'rgba(127,168,245,.05)'});
  K.tcu(95,420,{s:.9,label:'UE',sub:'クルマの通信機',a:a1});K.cell(300,420,{s:.9,label:'gNB',sub:'基地局',a:a1});
  K.node(595,400,200,70,'AMF',{icon:'operator',col:A5C.amf,sub:'登録の係',led:GREEN,a:a1});
  K.node(895,400,170,70,'AUSF',{icon:'shield',col:A5C.ausf,sub:'最終確認',led:GREEN,a:a1});
  K.node(1115,400,170,70,'UDM',{icon:'db',col:A5C.udm,sub:'加入データ',led:GREEN,a:a1});
  K.rings(300,420,t,A5,{n:2,max:60,a:.5*a1,clip:[260,380,80,80]});
  K.link([[165,420],[240,420]],TEAL,{k:seg(u,.5,1.2),a:a1});
  K.link([[360,420],[495,420]],TEAL,{k:seg(u,.6,1.4),a:a1});K.link([[695,400],[810,400]],TEAL,{k:seg(u,.8,1.6),a:a1});K.link([[980,400],[1030,400]],TEAL,{k:seg(u,.8,1.6),a:a1});
  // 4G：平文の IMSI
  const p4=seg(u,1.6,3.6);if(p4>0&&p4<1){const q=along([[165,420],[360,420]],ease(p4));circ(q[0],q[1],9,RED,{glow:RED,blur:22});circ(q[0],q[1],4,'#fff');pill('IMSI',q[0],q[1]-34,RED,{size:17})}
  const f4=seg(u,3.6,4.2)*(1-seg(u,5.6,6.2));pill('4G：IMSI が平文で流れる場面があった',230,520,RED,{size:16,a:f4});
  // 5G：SUCI
  const p5=seg(u,4.6,6.6);if(p5>0&&p5<1){const q=along([[165,420],[360,420]],ease(p5));circ(q[0],q[1],9,A5,{glow:A5,blur:22});circ(q[0],q[1],4,'#fff');pill('SUCI',q[0],q[1]-34,A5,{size:17})}
  const b1=seg(u,6,6.6);K.badge('1',90,600,A5,{r:18,fill:1,a:b1});pill('IMSI を空中に出さない',90+140,600,A5,{size:17,a:b1});
  // 2 つめ：ホーム網が最終判断
  const b2=seg(u,7.2,7.8);K.badge('2',520,600,A5,{r:18,fill:1,a:b2});pill('最終判断はホーム網',520+125,600,A5,{size:17,a:b2});
  rr(822,262,404,216,14,{stroke:GOLD,lw:3,glow:GOLD,a:seg(u,7.6,8.2)});
  // 3 つめ：鍵が 2 段ふえる
  const b3=seg(u,10.4,11);keyIcon(895,335,34,GOLD,b3);keyIcon(595,335,34,GOLD,b3);pill('KAUSF',895,295,A5C.ausf,{size:16,a:b3});pill('KSEAF',595,295,A5C.amf,{size:16,a:b3});
  K.badge('3',930,600,A5,{r:18,fill:1,a:seg(u,10.6,11.2)});pill('鍵を 2 段足した',930+100,600,A5,{size:17,a:seg(u,10.6,11.2)});
  },'cool');
cap(.5,6.2,'4GではIMSIが平文で流れる場面があった。5Gは隠して送る。');
cap(6.6,11.2,'成否を決めるのは、ホーム網。訪問網は一次チェックだけ。');
cap(11.4,13.8,'鍵は、2段ふえた。');ev(1.8,'tick');ev(4.8,'ok');ev(7.4,'big');ev(10.6,'ping');

// ============================================================ 3. SUCI をつくる
scene(16,'SUCI：加入者番号だけを、暗号にする',TAG,(u,d,t)=>{K.bg('paper',t);
  txt('SUPI',130,190,26,GOLD,{w:900});txt('もとの番号',130,222,15,DIM,{w:700});
  const sa=seg(u,.4,1);
  ['MCC／MNC','ルーティング識別子','加入者番号 MSIN'].forEach((s,i)=>a5_box(A5X[i],190,A5W[i],64,s,[TEAL,TEAL,GOLD][i],sa*seg(u,.4+i*.35,1+i*.35),18));
  txt('SUCI',130,370,26,A5,{w:900,a:seg(u,2,2.6)});txt('空中に出す形',130,402,15,DIM,{w:700,a:seg(u,2,2.6)});
  // 平文のまま残る 2 つ
  const pa=seg(u,2.4,3);[0,1].forEach(i=>{line(A5X[i],224,A5X[i],338,TEAL,2.5,{a:pa,dash:[6,6]});a5_box(A5X[i],370,A5W[i],64,['MCC／MNC','ルーティング識別子'][i],TEAL,pa,18)});
  pill('平文のまま：宛先のホーム網が分かる',467,455,TEAL,{size:16,a:seg(u,3.2,3.8)});
  // 鍵：ECIES
  const kA=seg(u,4.4,5),kB=seg(u,5.4,6),kE=seg(u,6.4,7);
  a5_box(230,520,330,64,'ホーム網の公開鍵',GOLD,kA,17);txt('（事前に書きこみ済み）',230,562,14,DIM,{a:kA});keyIcon(94,520,30,GOLD,kA);
  a5_box(230,625,330,64,'その場で作る一時の鍵',GOLD,kB,17);keyIcon(94,625,30,GOLD,kB);
  K.link([[395,524],[540,555]],GOLD,{k:seg(u,5,5.8),a:kA,arrow:1});K.link([[395,621],[540,585]],GOLD,{k:seg(u,6,6.8),a:kB,arrow:1});
  rr(540,525,200,70,12,{fill:'rgba(8,16,30,.94)',stroke:A5,lw:3,glow:A5,a:kE});txt('ECIES',640,552,22,A5,{w:900,a:kE});txt('で暗号にする',640,578,15,INK,{a:kE});
  const mk=seg(u,7.4,8.4)*(1-seg(u,10.2,10.8));K.link([[740,560],[876,560],[876,408]],A5,{k:seg(u,7.4,8.4),arrow:1,a:1-seg(u,10.2,10.8),dots:3,t});
  // 暗号になった MSIN
  const ca=seg(u,8.2,8.8),sd=u<11.4?1:2;
  rr(A5X[2]-A5W[2]/2,338,A5W[2],64,10,{fill:'rgba(8,16,30,.94)',stroke:A5,lw:2.8,glow:A5,a:ca});
  txt(a5_hex(sd,6),A5X[2]+12,370,20,A5,{w:700,a:ca});lockIcon(A5X[2]-A5W[2]/2+34,372,24,A5,ca);
  K.burst(A5X[2],370,seg(u,8.2,9),A5,{r:56});
  pill('暗号になるのは、ここだけ',A5X[2],452,A5,{size:16,a:seg(u,9.2,9.8)*(1-seg(u,10.8,11.2))});
  // 毎回変わる
  const rb=seg(u,11,11.8);K.burst(A5X[2],370,seg(u,11.2,12),GOLD,{r:56});
  pill('登録のたびに、値が変わる',A5X[2],452,GOLD,{size:17,a:rb});pill('一時の鍵が毎回ちがうから',A5X[2],500,GOLD,{size:16,a:seg(u,12.6,13.2)});
  a5_note('図の暗号の値は説明用の架空の例',seg(u,8.4,9));
  },'cool');
cap(.5,5.6,'端末は、番号の中の加入者の部分だけを、暗号にして送る。');
cap(6,10.4,'鍵は、ホーム網の公開鍵と、その場で作る一時の鍵。');
cap(10.8,15.6,'一時の鍵が毎回変わる。同じ人でも、値は毎回ちがう。');ev(1,'tick');ev(5,'tick');ev(6,'tick');ev(7,'big');ev(8.4,'ok');ev(11.4,'ping');

// ============================================================ 4. SUCI の旅
const a5_seq4=K.seq({x0:70,x1:1210,y0:92,y1:680,num:true,rowH:98,actors:[
  {id:'u',label:'UE',sub:'クルマの通信機',col:A5C.ue,icon:'tcu'},
  {id:'a',label:'AMF',sub:'訪問網',col:A5C.amf,icon:'operator'},
  {id:'f',label:'AUSF',sub:'ホーム網',col:A5C.ausf,icon:'shield'},
  {id:'d',label:'UDM',sub:'ホーム網（中にSIDF）',col:A5C.udm,icon:'db'}],
 msgs:[
  {t:1,from:'u',to:'a',label:'SUCI を送る',note:'登録の要求に入れる'},
  {t:3,from:'a',to:'a',label:'復号できない'},
  {t:4.8,from:'a',to:'f',label:'SUCI をそのまま渡す'},
  {t:6.8,from:'f',to:'d',label:'SUCI を渡す'},
  {t:8.8,from:'d',to:'d',label:'SIDF が復号',note:'ホーム網の秘密鍵で SUPI を取り出す'}]});
scene(14,'復号できるのは、ホーム網だけ',TAG,(u,d,t)=>{K.bg('grid',t);a5_seq4.draw(u,1,{});
  const a=seg(u,11,11.8);pill('SUPI は、認証が成功するまで AMF に渡らない',640,640,GOLD,{size:19,a});
  },'cool');
cap(.5,6,'訪問網のAMFは、SUCIを復号できない。そのまま渡す。');
cap(6.4,10.8,'復号するのは、ホーム網のUDMの中のSIDFだけ。');
cap(11,13.8,'SUPIが戻るのは、成功してから。');ev(1,'up');ev(3,'no');ev(4.8,'whoosh');ev(6.8,'whoosh');ev(8.8,'ok');

// ============================================================ 5. 2 つの方式
const a5_nodes=[
 {id:'q',kind:'q',label:'どちらの方式？',sub:'ホーム網の UDM が決める',x:640,y:150,w:340,col:A5C.udm},
 {id:'a1',kind:'a',label:'5G-AKA',sub:'移動体事業者の標準的な選択',x:330,y:340,w:400,col:A5},
 {id:'a2',kind:'a',label:"EAP-AKA'",sub:'EAP の枠組みで AKA を運ぶ',x:950,y:340,w:400,col:BLUE},
 {id:'c',kind:'a',label:'KSEAF 以降の階層は共通',x:640,y:560,w:440,col:GOLD}];
const a5_edges=[{from:'q',to:'a1',label:'加入者データ'},{from:'q',to:'a2'},{from:'a1',to:'c'},{from:'a2',to:'c'}];
const a5_tree=K.tree({nodes:a5_nodes,edges:a5_edges});
scene(12,'認証の方式は 2 つ',TAG,(u,d,t)=>{K.bg('paper',t);
  a5_tree.draw(u,1,{path:u<6.6?['q','a1']:(u<9?['q','a2']:undefined),k:u<6.6?seg(u,1.4,3):(u<9?seg(u,6.6,8):1)});
  pill('NAS に RAND・AUTN・RES* を直接入れる',330,430,A5,{size:16,a:seg(u,3,3.6)});pill('AUSF が XRES* を持って比べる',330,478,A5,{size:16,a:seg(u,3.6,4.2)});
  pill('NAS の EAP message IE に入れる',950,430,BLUE,{size:16,a:seg(u,7.2,7.8)});pill('非 3GPP アクセスや私設網でも使える',950,478,BLUE,{size:16,a:seg(u,7.8,8.4)});
  },'cool');
cap(.5,5.6,'認証の方式は2つ。決めるのは、ホーム網のUDM。');
cap(6,11.6,'標準的なのは5G-AKA。KSEAFから先は、どちらも共通。');ev(1.6,'tick');ev(6.8,'tick');ev(9.4,'ok');

// ============================================================ 6. 5G-AKA ① 問題を届ける
const a5_seq6=K.seq({x0:70,x1:1210,y0:92,y1:660,num:true,rowH:100,actors:[
  {id:'u',label:'UE',sub:'クルマの通信機',col:A5C.ue,icon:'tcu'},
  {id:'a',label:'AMF',sub:'訪問網',col:A5C.amf,icon:'operator'},
  {id:'f',label:'AUSF',sub:'ホーム網',col:A5C.ausf,icon:'shield'},
  {id:'d',label:'UDM',sub:'ホーム網',col:A5C.udm,icon:'db'}],
 msgs:[
  {t:1,from:'d',to:'d',label:'認証ベクトルを作る',note:'K は網の外へ出ない'},
  {t:3.2,from:'d',to:'f',label:'ベクトルを渡す',note:'RAND・AUTN・XRES*・KAUSF'},
  {t:5.4,from:'f',to:'a',label:'問題と HXRES*',note:'RAND・AUTN・HXRES*'},
  {t:7.6,from:'a',to:'u',label:'Authentication Request',note:'RAND と AUTN'},
  {t:9.8,from:'u',to:'u',label:'AUTN を検査',note:'MAC・SQN の鮮度・分離ビット'}]});
scene(15,'5G-AKA ① 問題を、端末に届ける',TAG,(u,d,t)=>{K.bg('grid',t);a5_seq6.draw(u,1,{});
  pill('AUSF は XRES* を預かる。AMF は XRES* を持たない',640,640,GOLD,{size:18,a:seg(u,11.6,12.4)});
  },'cool');
cap(.5,5.2,'UDMが、問題と正解の組（認証ベクトル）を作る。');
cap(5.4,9.6,'AUSFは正解を預かる。AMFにはハッシュ値だけ。');
cap(9.8,14.6,'端末は、AUTNのMACと、SQNの鮮度を検査する。');ev(1,'tick');ev(3.2,'dn');ev(5.4,'dn');ev(7.6,'whoosh');ev(9.8,'ok');

// ============================================================ 7. 5G-AKA ② 二段で確かめる
const a5_seq7=K.seq({x0:70,x1:1210,y0:92,y1:684,num:true,rowH:86,actors:[
  {id:'u',label:'UE',sub:'クルマの通信機',col:A5C.ue,icon:'tcu'},
  {id:'a',label:'AMF',sub:'訪問網',col:A5C.amf,icon:'operator'},
  {id:'f',label:'AUSF',sub:'ホーム網',col:A5C.ausf,icon:'shield'},
  {id:'d',label:'UDM',sub:'ホーム網',col:A5C.udm,icon:'db'}],
 msgs:[
  {t:1,from:'u',to:'a',label:'Authentication Response',note:'RES*'},
  {t:3,from:'a',to:'a',label:'HRES* と HXRES* を比べる',note:'一次チェック（訪問網）'},
  {t:6.8,from:'f',to:'f',label:'UE の RES* と XRES* を比べる',note:'最終確認（ホーム網）'},
  {t:9,from:'f',to:'a',label:'成功：KSEAF と SUPI',dash:true},
  {t:11,from:'f',to:'d',label:'ResultConfirmation'}]});
scene(16,'5G-AKA ② 二段で確かめる',TAG,(u,d,t)=>{K.bg('grid',t);a5_seq7.draw(u,1,{});
  K.stamp('ホーム網が確定',300,610,A5,seg(u,12.6,13.4),{size:28,fade:seg(u,15,15.8)});
  },'cool');
cap(.5,6,'端末が答えを返す。AMFは、ハッシュ値で一次チェック。');
cap(6.4,10.8,'でも、最終確認はホーム網のAUSF。一致したら成功。');
cap(11,15.6,'成功して初めて、KSEAFとSUPIがAMFに渡る。');ev(1,'up');ev(3,'tick');ev(6.8,'big');ev(9,'ok');ev(12.8,'ok');

// ============================================================ 8. だれが何を持つか（4G との違い）
scene(14,'AMFとAUSFが見るもの',TAG,(u,d,t)=>{K.bg('grid',t);
  const R=K.split(seg(u,.2,.8),{lt:'訪問網の AMF：一次チェック',rt:'ホーム網の AUSF：最終確認',lc:A5C.amf,rc:A5C.ausf,y0:92,y1:560});
  const L=R[0],Q=R[1],lx=L[0]+L[2]/2,rx=Q[0]+Q[2]/2;
  // 左：HRES* と HXRES*
  const la=seg(u,1,1.6);
  a5_box(lx-110,230,190,66,'HXRES*',A5C.amf,la,22);txt('AUSF から受け取る',lx-110,285,15,DIM,{a:la});
  const ra=seg(u,1.8,2.4);a5_box(lx+110,230,190,66,'HRES*',TEAL,ra,22);txt('RES* から自分で計算',lx+110,285,15,DIM,{a:ra});
  const ca=seg(u,3.2,3.8);txt('＝ ？',lx,340,26,A5,{w:900,a:ca});check(lx,400,34,GREEN,seg(u,4,4.6));
  pill('XRES* は持たない',lx,470,RED,{size:17,a:seg(u,5,5.6)});
  // 右：RES* と XRES*
  const xa=seg(u,5.6,6.2);
  a5_box(rx-110,230,190,66,'XRES*',A5C.ausf,xa,22);txt('UDM から受け取る',rx-110,285,15,DIM,{a:xa});
  a5_box(rx+110,230,190,66,'RES*',TEAL,seg(u,6.2,6.8),22);txt('端末の答え',rx+110,285,15,DIM,{a:seg(u,6.2,6.8)});
  txt('＝ ？',rx,340,26,A5,{w:900,a:seg(u,6.8,7.4)});check(rx,400,34,GREEN,seg(u,7.6,8.2));K.burst(rx,400,seg(u,7.6,8.4),GREEN,{r:50});
  pill('成否を確定する',rx,470,GOLD,{size:17,a:seg(u,8.2,8.8)});
  // 下の帯：4G との対比、網名との結びつき
  pill('4G：MME が XRES と RES を比べて終わり',lx+300,610,DIM,{size:17,a:seg(u,10.4,11)});
  pill('RES* はサービング網名と結びつく。ほかの網では使えない',lx+300,650-0,A5,{size:17,a:seg(u,11.6,12.2)});
  },'cool');
cap(.5,5.6,'AMFが見るのは、HRES*とHXRES*だけ。');
cap(5.8,10.2,'AUSFが見るのは、RES*とXRES*。');
cap(10.4,13.8,'4Gは、MMEが比べて終わりだった。');ev(1,'tick');ev(4,'ok');ev(6.2,'tick');ev(7.8,'big');

// ============================================================ 9. 鍵階層
const a5_ky={k:170,ck:250,kausf:330,kseaf:410,kamf:490,nas:585};
function a5_key(px,py,w,label,col,a,glow,sub){if(a<=0)return;rr(px-w/2,py-26,w,52,10,{fill:'rgba(8,16,30,.94)',stroke:col,lw:glow?3.5:2.4,a,glow:glow?col:null});K.fit(label,px+10,py+1,w-52,17,INK,{w:700,a});keyIcon(px-w/2+24,py,18,col,a)}
function a5_vl(px,y1,y2,col,k,a){line(px,y1+26,px,y1+26+(y2-y1-52)*k,col,2.5,{a});if(k>.95)arrow(px,y2-28,px,y2-26,col,{a,h:9})}
scene(17,'鍵階層：4G と並べる',TAG,(u,d,t)=>{K.bg('paper',t);
  const C4=330,C5=900,ky=a5_ky;
  txt('4G',C4,110,26,TEAL,{w:900,a:seg(u,.2,.8)});txt('5G',C5,110,26,A5,{w:900,a:seg(u,4.6,5.2)});
  line(615,130,615,640,DIM,1.5,{dash:[4,8],a:.6*seg(u,.2,.8)});
  // 4G
  const r4=[['K',ky.k,GOLD],['CK／IK',ky.ck,GOLD],['KASME',ky.kamf,TEAL],['NAS 鍵・KeNB',ky.nas,TEAL]];
  r4.forEach((r,i)=>{const a=seg(u,.6+i*.9,1.3+i*.9);a5_key(C4,r[1],240,r[0],r[2],a)});
  a5_vl(C4,ky.k,ky.ck,GOLD,seg(u,1.2,1.8),seg(u,1.2,1.8));
  line(C4,ky.ck+26,C4,ky.kamf-26,TEAL,2.5,{a:seg(u,2.4,3),dash:[8,6]});line(C4,ky.kamf+26,C4,ky.nas-26,TEAL,2.5,{a:seg(u,3.3,3.9)});
  // 5G
  const r5=[['K',ky.k,GOLD],['CK／IK',ky.ck,GOLD],['KAUSF',ky.kausf,A5C.ausf],['KSEAF',ky.kseaf,A5C.amf],['KAMF',ky.kamf,TEAL],['NAS 鍵・KgNB',ky.nas,TEAL]];
  const hot=seg(u,8.6,9.2)*(1-seg(u,12.6,13.2));
  r5.forEach((r,i)=>{const a=seg(u,5+i*.5,5.6+i*.5);a5_key(C5,r[1],240,r[0],r[2],a,(i===2||i===3)&&hot>0)});
  for(let i=0;i<5;i++){const y1=r5[i][1],y2=r5[i+1][1];line(C5,y1+26,C5,y2-26,i>=1&&i<=3?A5:GOLD,2.5,{a:seg(u,5.4+i*.5,6+i*.5)})}
  // 足された 2 段
  const ad=seg(u,8.4,9)*(1-seg(u,12.6,13.2));
  pill('5G で足された 2 段',615,370,A5,{size:17,a:ad});line(675,360,780,334,A5,2,{a:ad,dash:[5,5]});line(675,380,780,408,A5,2,{a:ad,dash:[5,5]});
  // 網の境目
  const bd=seg(u,9.6,10.4);line(760,370,1040,370,GOLD,2.5,{dash:[10,7],a:bd});
  txt('ホーム網にとどまる',1135,250,17,A5C.ausf,{w:800,a:bd});txt('訪問網が持つ',1135,470,17,A5C.amf,{w:800,a:bd});
  const bk=seg(u,9.8,10.4);line(1020,150,1020,350,A5C.ausf,2.5,{a:bk});line(1020,390,1020,605,A5C.amf,2.5,{a:bk});
  // 訪問網は KSEAF から先
  const sp=seg(u,12.8,13.6);
  if(sp>0){K.spot(900,410,110,.6*sp);a5_key(C5,ky.kseaf,240,'KSEAF',A5C.amf,sp,true);pill('ここから先しか持てない',615,440,GOLD,{size:17,a:seg(u,13.6,14.2)});pill('だから KAUSF を逆算できない',615,490,A5,{size:16,a:seg(u,14.4,15)})}
  },'cool');
cap(.5,5,'まず4Gの鍵。Kから、KASME、NAS鍵、KeNBへ。');
cap(5.4,9.6,'5Gは、間にKAUSFとKSEAFの2段を足した。');
cap(10,16.4,'KAUSFはホーム網に残る。訪問網は、KSEAFから先しか持てない。');ev(1,'tick');ev(5.2,'tick');ev(8.6,'big');ev(9.8,'ping');ev(13,'ok');

// ============================================================ 10. NAS と AS のセキュリティの開始
const a5_seq10=K.seq({x0:50,x1:700,y0:92,y1:680,num:true,rowH:100,actors:[
  {id:'u',label:'UE',col:A5C.ue,icon:'tcu'},
  {id:'g',label:'gNB',col:A5C.gnb,icon:'cell'},
  {id:'a',label:'AMF',col:A5C.amf,icon:'operator'}],
 msgs:[
  {t:1,from:'a',to:'a',label:'NAS 鍵を導出',note:'KAMF から'},
  {t:3,from:'a',to:'u',label:'Security Mode Command',note:'NAS セキュリティの開始'},
  {t:5,from:'u',to:'a',label:'Security Mode Complete',dash:true},
  {t:7,from:'a',to:'g',label:'KgNB を渡す',note:'NGAP で'},
  {t:9,from:'g',to:'g',label:'RRC・UP の鍵を導出'}]});
scene(15,'NAS と AS の保護を始める',TAG,(u,d,t)=>{K.bg('grid',t);a5_seq10.draw(u,1,{});
  const ta=seg(u,10,10.6);
  K.table(740,150,{cols:[{label:'名前',w:150,mono:true},{label:'中身',w:300}],rows:[['NEA1','SNOW 3G'],['NEA2','AES'],['NEA3','ZUC'],['NEA0／NIA0','保護なし']],k:seg(u,10,12.5)*4,rowH:52,size:18,col:A5,hdrH:42,a:ta,hl:u>12.6?[[3,-1,GOLD]]:[]});
  pill('NIA0 は、認証されていない緊急通報のときだけ',990,420,GOLD,{size:16,a:seg(u,12.8,13.4)});
  },'cool');
cap(.5,5.2,'認証が済むと、AMFがNAS鍵を作って保護を始める。');
cap(5.4,9.4,'KgNBは端末とAMFが作り、AMFが渡す。');
cap(9.6,14.6,'gNBは、そこからRRCとUPの鍵を作る。暗号の型は表のとおり。');ev(1,'tick');ev(3,'whoosh');ev(5,'dn');ev(7,'whoosh');ev(9,'ok');

// ============================================================ 11. SBI の保護と SEPP
scene(16,'コアの中と、事業者の間を守る',TAG,(u,d,t)=>{K.bg('room',t,{dim:.3});
  const a1=seg(u,.2,.8);
  K.zone(40,110,740,510,'1つの網の中（SBI）',TEAL,{a:a1,fill:'rgba(95,200,200,.05)'});
  K.zone(810,110,430,510,'事業者のあいだ',GOLD,{a:seg(u,8.4,9),fill:'rgba(217,184,74,.05)'});
  K.node(150,260,190,70,'コンシューマー',{icon:'operator',col:A5C.amf,sub:'サービスを呼ぶ',a:a1});
  K.node(410,190,190,70,'NRF',{icon:'loupe',col:A5C.nrf,sub:'認可サーバー',a:a1});
  K.node(670,260,190,70,'プロデューサー',{icon:'server',col:A5C.udm,sub:'サービスを出す',a:a1});
  // TLS
  const L=[[250,290],[570,290]];K.link(L,A5,{k:seg(u,1,2),a:a1,dim:u<1.6?0:0,lw:3});
  lockIcon(410,342,24,A5,seg(u,1.8,2.4));pill('TLS：暗号化し、証明書で認証',410,392,A5,{size:16,a:seg(u,2,2.6)});
  // トークンを要求
  K.link([[220,225],[315,190]],GOLD,{k:seg(u,3.6,4.4),arrow:1});pill('トークンを要求',185,170,GOLD,{size:16,a:seg(u,4,4.6)});
  const tk=seg(u,4.8,6);if(tk>0&&tk<1){const q=along([[315,200],[220,240]],ease(tk));circ(q[0],q[1],9,GOLD2,{glow:GOLD2,blur:22});circ(q[0],q[1],4,'#fff')}
  // トークンの中身
  const ta=seg(u,5.6,6.2);rr(100,450,300,150,12,{fill:'rgba(8,16,30,.94)',stroke:GOLD,lw:2.5,a:ta,glow:GOLD});
  txt('署名つきのトークン',250,478,17,GOLD,{w:800,a:ta});['呼び出し元','呼び出し先','使ってよい範囲','有効期限'].forEach((s,i)=>txt(s,250,508+i*24,16,INK,{a:seg(u,6.2+i*.3,6.7+i*.3)}));
  // 呼び出しと検証
  const cl=seg(u,7,7.8);if(cl>0&&cl<1){const q=along(L,ease(cl));circ(q[0],q[1],9,GOLD2,{glow:GOLD2,blur:22});circ(q[0],q[1],4,'#fff');pill('トークン付き',q[0],q[1]-34,GOLD,{size:16,a:1})}
  const vf=seg(u,7.8,8.4);pill('署名と内容を検証してから処理',640,470,GREEN,{size:16,a:vf});check(640,520,30,GREEN,seg(u,8.2,8.8));
  // SEPP
  K.node(920,260,170,70,'SEPP',{icon:'firewall',col:GOLD,sub:'こちら側',a:seg(u,9,9.6)});
  K.node(1140,260,170,70,'SEPP',{icon:'firewall',col:GOLD,sub:'相手側',a:seg(u,9.4,10)});
  const n32=[[1005,260],[1055,260]];K.link(n32,GOLD,{k:seg(u,10,10.6),a:seg(u,10,10.6),lw:3});
  pill('N32',1030,215,GOLD,{size:16,a:seg(u,10.4,11)});
  pill('N32-c：保護の方式を取り決める',1025,360,GOLD,{size:16,a:seg(u,11,11.6)});
  pill('N32-f：情報要素の一部を保護して転送',1025,420,GOLD,{size:16,a:seg(u,12.4,13)});
  K.flowDots([[1005,300],[1075,300]],t,GOLD2,{n:3,a:seg(u,13,13.6),r:4});
  },'cool');
cap(.5,5.6,'網の中の呼び出しは、TLSで暗号化し、証明書で認証する。');
cap(5.8,10.4,'OAuth 2.0。NRFが署名つきトークンを出す。');
cap(10.6,15.6,'事業者のあいだは、SEPPが境界で守る。');ev(1.6,'tick');ev(3.8,'up');ev(5.2,'dn');ev(7,'whoosh');ev(8.4,'ok');ev(10,'ping');

// ============================================================ 12. 落とし穴：SUCI なのに、隠れていない
function a5_suci(py,hidden,a,sd){
  a5_box(A5X[0],py,A5W[0],64,'MCC／MNC',TEAL,a,18);a5_box(A5X[1],py,A5W[1],64,'ルーティング識別子',TEAL,a,18);
  if(hidden){rr(A5X[2]-A5W[2]/2,py-32,A5W[2],64,10,{fill:'rgba(8,16,30,.94)',stroke:A5,lw:2.8,glow:A5,a});txt(a5_hex(sd,6),A5X[2]+12,py+1,20,A5,{w:700,a});lockIcon(A5X[2]-A5W[2]/2+34,py+3,24,A5,a)}
  else{rr(A5X[2]-A5W[2]/2,py-32,A5W[2],64,10,{fill:'rgba(40,12,12,.94)',stroke:RED,lw:2.8,glow:RED,a});txt('加入者番号 MSIN',A5X[2]+12,py+1,18,INK,{w:700,a});lockIcon(A5X[2]-A5W[2]/2+34,py+3,24,RED,a*.8);line(A5X[2]-A5W[2]/2+16,py+22,A5X[2]-A5W[2]/2+52,py-20,RED,3,{a})}}
scene(14,'落とし穴：SUCI なのに、隠れていない',TAG,(u,d,t)=>{K.bg('grid',t);
  txt('どちらも、形は SUCI',640,120,24,INK,{w:800,a:seg(u,.2,.8)});
  txt('暗号化あり',130,250,20,A5,{w:900,a:seg(u,.6,1.2)});a5_suci(250,true,seg(u,.6,1.2),3);
  txt('null スキーム',130,420,20,RED,{w:900,a:seg(u,1.4,2)});a5_suci(420,false,seg(u,1.4,2),0);
  // 虫めがねが 2 行を見くらべる
  const lp=seg(u,3,5)*(1-seg(u,5.2,5.8)),ly=250+(420-250)*ease(seg(u,3,5.2));
  if(u>3&&u<6.4){K.loupe(1130,ly,{s:.9,a:Math.min(1,lp+.001)})}
  const w=seg(u,5.4,6);K.warn(1130,420,{s:.9,a:w});K.burst(A5X[2],420,seg(u,5.4,6.2),RED,{r:56});
  pill('SUCI だから隠れている、とは言えない',640,560,GOLD,{size:20,a:seg(u,7,7.8)});
  pill('null を使うか、使えないときどうするかは、事業者の設定と端末の挙動しだい',640,620,TEAL,{size:17,a:seg(u,10,10.8)});
  a5_note('図の暗号の値は説明用の架空の例',seg(u,.8,1.4));
  },'tense');
cap(.5,5.6,'SUCIという名前でも、中身が隠れているとは限らない。');
cap(6,9.8,'nullスキームだと、暗号化されない。');
cap(10,13.8,'使うかどうかは、事業者の設定と端末しだい。');ev(1,'tick');ev(5.5,'buzz');ev(7,'ping');

// ============================================================ 13. まとめ
scene(9,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});K.recap(u,['IMSI は SUCI にして、隠して送る','最終確認は、ホーム網の AUSF','KAUSF と KSEAF で、鍵を網ごとに分ける','網の中は TLS と OAuth、境目は SEPP'],{col:A5,t0:.6,step:1.2})},'bright');
cap(.5,4.8,'IMSIは隠して送り、ホーム網が最終確認する。');
cap(5,8.8,'鍵は網ごとに分け、境目はSEPPで守る。');ev(.8,'tick');ev(2,'tick');ev(3.2,'tick');ev(4.4,'ok');

// ============================================================ 14. しめ
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'たしかめ合い、鍵を分ける。','5Gの認証とセキュリティ：何を、何から、どう守るか'),'bright');
cap(.8,7,'たしかめ合って、鍵を分ける。それが5Gの守り方です。');ev(2,'big');
