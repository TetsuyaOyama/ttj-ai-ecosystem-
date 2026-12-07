const TAGV=['VOICE ON 5G',GREEN];
function vMini(cx,gy,sc,o={}){x.save();x.translate(cx,gy);x.scale(sc,sc);car(0,0,Object.assign({lights:1},o));x.restore()}
function vPk(pts,p,label,col,dx=0){if(p<=0||p>=1)return;const q=along(pts,ease(p));circ(q[0],q[1],9,col,{glow:col,blur:22});circ(q[0],q[1],4,'#fff');if(label)pill(label,q[0]+dx,q[1],col,{size:17})}
function vNb(cx,cy,w,h,label,col,a=1,o={}){rr(cx-w/2,cy-h/2,w,h,12,{fill:'rgba(8,16,30,.95)',stroke:col,lw:o.lw||2.5,a,glow:o.glow?col:null});txt(label,cx,cy-(o.sub?11:0),o.size||19,INK,{w:900,a});if(o.sub)txt(o.sub,cx,cy+15,o.ss||14,o.sc||col,{w:700,a})}
const VA=250,VB=1030;

// 1 題
scene(6,'',TAGV,(u,d,t)=>{bgRoad(t);const a=seg(u,.6,1.6);
  tower(VA,540,210,'5G の基地局',{col:GREEN,a});tower(VB,540,210,'4G の基地局',{col:GOLD,a});vMini(640,540,.55);
  waves([647,454],[VA,330],t,GREEN,.6*a,2);
  title('5Gの音声','そのまま話すか、4Gへ移って話すか',a,{y:170,size:84})},'cool');
cap(1,5.6,'5Gの網で、電話はどうかけるのか。5Gのまま話すのか。それとも、4Gへ移って話すのか。');ev(.6,'ding');

// 2 IMS だけ ＋ 3つの方法
scene(14,'5G の音声は、IMS のパケットだけ',TAGV,(u,d,t)=>{bgPlant(t);
  const a=seg(u,.5,1.1),k=seg(u,3.2,3.8);
  rr(130,130,1020,84,12,{fill:'rgba(8,16,30,.95)',stroke:k>0?DIM:GOLD,lw:2.5,a:a*(k>0?.5:1)});txt('回線交換（CS）の道',170,172,22,k>0?DIM:GOLD,{al:'left',w:900,a:a*(k>0?.6:1)});
  if(k>0){line(700,150,1110,194,RED,6,{a:k});line(1110,150,700,194,RED,6,{a:k});txt('5GC には、ない',570,172,20,RED,{w:900,a:k})}
  rr(130,240,1020,84,12,{fill:'rgba(8,16,30,.95)',stroke:GREEN,lw:3,a:seg(u,3.6,4.2),glow:GREEN});txt('IMS（SIP で呼を制御）の上の、パケット音声',170,282,22,GREEN,{al:'left',w:900,a:seg(u,3.6,4.2)});
  if(u>4.2)for(let i=0;i<4;i++){const p=((t*.3)+i/4)%1;circ(800+p*320,282,6,GREEN,{glow:GREEN,a:seg(u,4.2,4.8)})}
  const M=[['VoNR','5G のまま通話',GREEN,'通話中の無線：NR'],['EPS フォールバック','通話のときだけ LTE へ',GOLD,'通話中の無線：LTE（VoLTE）'],['RAT フォールバック','コアは 5GC のまま、無線だけ LTE',BLUE,'通話中の無線：LTE（5GC につながる）']];
  M.forEach((m,i)=>{const b=out(seg(u,6+i*1.8,6.6+i*1.8)),cx=225+i*415;card(cx-190,370,380,200,m[2],b,0);txt(m[0],cx,418,25,m[2],{w:900,a:b});txt(m[1],cx,470,16,INK,{w:700,a:b});txt(m[3],cx,520,14,DIM,{w:700,a:b})});
  pill('どの方法でも、通話の制御は IMS。5GC は音声用の品質を用意する役',640,625,GOLD,{a:seg(u,12,12.6),size:18})},'cool');
cap(.5,5.8,'5Gのコアには、回線交換の道がない。音声は、4GのVoLTEと同じ、IMSの上のパケットで運ぶ。');cap(6,13.5,'方法は3つ。5Gのまま話すVoNR。通話のときだけ4Gへ移るEPSフォールバック。無線だけLTEに移るRATフォールバック。');ev(3.2,'no');ev(6,'tick');ev(7.8,'tick');ev(9.6,'tick');

// 3 IMS との接続
scene(12,'IMS につながる道を用意する',TAGV,(u,d,t)=>{bgPlant(t);
  vNb(640,170,260,90,'SMF',GOLD,seg(u,.4,1),{sub:'セッションの係',sc:GOLD2,size:24});
  vNb(1080,400,240,90,'P-CSCF',GREEN,seg(u,.4,1),{sub:'IMS の入口',sc:GREEN,size:24});
  vNb(240,400,200,90,'端末',TEAL,seg(u,.4,1),{size:24});
  const s=seg(u,1.2,1.8);rr(150,330,1000,140,16,{stroke:BLUE,lw:2,dash:[8,8],a:s*.7});txt('IMS 用の接続先（DNN は一般に ims）のセッション',640,496,17,BLUE,{w:700,a:s});
  txt('既定の品質：5QI 5（IMS の信号用）',640,524,17,BLUE,{w:700,a:s});
  line(240,355,600,215,DIM,2,{dash:[4,8],a:s});line(680,215,1040,355,DIM,2,{dash:[4,8],a:s});
  if(u>2&&u<5)packet([[240,355],[600,215]],seg(u,2,5),'P-CSCF のアドレスは？',TEAL);
  if(u>5.4&&u<8)packet([[600,215],[240,355]],seg(u,5.4,8),'アドレスはこれ',GOLD);
  if(u>8.4&&u<11)packet([[300,400],[980,400]],seg(u,8.4,11),'SIP の信号',GREEN);
  pill('セッションを作るとき、端末が P-CSCF のアドレスを要求し、SMF が応答に入れる',640,600,GOLD,{a:seg(u,5.6,6.2),size:18})},'road');
cap(.5,7.4,'端末は、IMS用のセッションを持つ。作るときにP-CSCFのアドレスを尋ね、SMFが応答に入れて返す。');cap(7.8,11.5,'SIPの信号は、このセッションの上でP-CSCFに届く。');ev(2,'whoosh');ev(5.4,'whoosh');ev(8.4,'whoosh');

// 4 IMS-VoPS
scene(13,'この網で音声は使えるか：IMS-VoPS',TAGV,(u,d,t)=>{bgPlant(t);
  vNb(200,200,220,90,'登録の係',GOLD,seg(u,.4,1),{sub:'AMF',sc:GOLD2,size:22});vNb(200,470,200,80,'端末',TEAL,seg(u,.4,1),{size:22});
  line(200,245,200,430,DIM,2,{dash:[4,8]});
  if(u>1.4&&u<4)packet([[200,245],[200,430]],seg(u,1.4,4),'登録を受け付けた：音声は対応',GREEN);
  const C=[['NR が、音声用の品質のフローを出せる','VoNR'],['5GC につながる LTE で音声ができ、gNB が移せる','RAT フォールバック'],['EPC が IMS 音声に対応し、gNB が EPS へ移せる','EPS フォールバック']];
  txt('次のどれかが成り立つとき、「対応」と伝える',700,140,20,GOLD2,{w:900,a:seg(u,3,3.6)});
  C.forEach((c,i)=>{const a=out(seg(u,3.8+i*1.8,4.4+i*1.8)),y=190+i*110;card(430,y,740,90,GREEN,a,0);txt(c[0],460,y+32,19,INK,{al:'left',w:700,a});txt(c[1],460,y+64,17,GREEN,{al:'left',w:900,a})});
  pill('値は登録エリア単位。端末は、音声の方法を選ぶのに使う',640,590,TEAL,{a:seg(u,9.6,10.2),size:19});
  pill('「非対応」なら、端末は VoLTE や 3G／2G への移動を考える',640,642,RED,{a:seg(u,11.2,11.8),size:18})},'deep');
cap(.5,3.8,'登録のとき、網は端末に、この登録エリアで音声が使えるかを伝える。これがIMS-VoPSだ。');cap(4,12.5,'対応と言えるのは、5Gのまま、5Gにつながる4Gで、または4Gへ移して、音声ができるとき。非対応なら、端末は別の道を考える。');ev(1.4,'whoosh');for(let i=0;i<3;i++)ev(3.8+i*1.8,'tick');ev(9.6,'ok');ev(11.2,'no');

// 5 VoNR の発信
scene(15,'VoNR の発信：呼の制御と、品質の用意',TAGV,(u,d,t)=>{bgPlant(t);
  const X=[140,470,800,1130],N=[['端末','',TEAL],['P-CSCF','IMS・呼の制御',GREEN],['PCF','ポリシーの係',BLUE],['SMF','セッションの係',GOLD]];
  X.forEach((cx,i)=>line(cx,215,cx,590,'rgba(147,160,181,.35)',2,{dash:[4,8]}));
  const S=[[0,1,'SIP INVITE',255,1,GREEN],[1,2,'音声か映像か、ビットレート（N5）',335,2.6,BLUE],[2,3,'ルールにして渡す（N7）',415,4.2,GOLD]];
  S.forEach(s=>{const a=seg(u,s[4],s[4]+.7);arrow(X[s[0]]+8,s[3],X[s[1]]-8,s[3],s[5],{a,lw:3.5});txt(s[2],(X[s[0]]+X[s[1]])/2,s[3]-20,s[2].length>14?15:17,INK,{w:700,a})});
  const b=seg(u,6,6.8);rr(850,470,350,70,12,{fill:'rgba(8,16,30,.95)',stroke:GREEN,lw:3,a:b,glow:GREEN});txt('5QI 1 の音声用フローを作る',1025,505,18,GREEN,{w:900,a:b});
  N.forEach((n,i)=>vNb(X[i],170,230,80,n[0],n[2],1,{sub:n[1]||null,sc:DIM,size:22}));
  pill('主な流れ',100,120,GOLD,{size:16});
  pill('SIP の進みと、品質の用意が揃って、はじめて呼び出しが進む',640,628,GOLD,{a:seg(u,9.6,10.2),size:19});
  pill('QoS フローの追加の細部は、第20章の手順のとおり',640,676,DIM,{a:seg(u,12,12.6),size:15,tc:DIM})},'road');
cap(.5,6,'端末がSIPのINVITEを送る。P-CSCFは、音声かどうかとビットレートをPCFに伝える。PCFがルールにしてSMFへ渡す。');cap(6.3,13.5,'SMFは、5QI 1の音声用フローを作る。SIPの進みと、この品質の用意が揃わないと、呼び出しは進まない。');ev(2.2,'tick');ev(3.4,'tick');ev(5,'tick');ev(6.2,'ok');

// 6 EPS フォールバック
scene(14,'EPS フォールバック：断るのは、正常な動き',TAGV,(u,d,t)=>{bgRoad(t);
  const k=ease(seg(u,8,11.5)),cx=VA+60+k*(VB-VA-120);
  tower(VA,540,210,'5G の基地局（gNB）',{col:GREEN});tower(VB,540,210,'4G の基地局',{col:GOLD});vMini(cx,540,.55);
  vNb(VA+80,120,220,64,'5GC',GOLD,1,{size:22});line(VA,330,VA+40,152,DIM,2,{dash:[4,8]});
  if(u<8)waves([cx+7,454],[VA,330],t,GREEN,.6,2);else if(k>.6)waves([cx+7,454],[VB,330],t,GOLD,.8,2);
  if(u>1.4&&u<3.8)vPk([[VA+60,152],[VA,330]],seg(u,1.4,3.8),'音声用のフローを作れ',GOLD,170);
  if(u>4.4&&u<6.8)vPk([[VA,330],[VA+60,152]],seg(u,4.4,6.8),'断る',RED,60);
  if(u>6.8)txt('×',VA+30,230,54,RED,{w:900,a:seg(u,6.8,7.2)});
  if(u>5)pill('失敗の原因：音声のための LTE への移動を始める合図',640,640,RED,{a:seg(u,5,5.6),size:17});
  if(u>8.4)pill('LTE の上の VoLTE に切りかわる',VB,270,GOLD,{a:seg(u,11,11.6),size:17});
  if(u>11.8)pill('網が音声を断るのは、障害ではない',640,100,GREEN,{a:seg(u,11.8,12.4),size:19})},'tense');
cap(.5,7,'5Gが音声に対応していないとき。音声用のフローを作る依頼を、基地局のgNBが断る。これがきっかけだ。');cap(7.3,13.5,'その合図で、端末はLTEへ移り、VoLTEに切りかわる。断ったのは障害ではなく、正常な動きだ。');ev(1.4,'whoosh');ev(4.4,'no');ev(8,'whoosh');ev(11,'ok');

// 7 N26 あり・なし
scene(13,'LTE への移り方：N26 の有無',TAGV,(u,d,t)=>{bgPlant(t);
  const L=[['N26 あり','AMF と MME の間の線（N26）',GREEN,[['5G で発信'],['ハンドオーバー'],['LTE で VoLTE']],'ハンドオーバーで移る'],['N26 なし','',GOLD,[['5G で発信'],['リダイレクト'],['LTE で TAU（またはアタッチ）をやり直す'],['LTE で VoLTE']],'リダイレクトで移り、LTE 側でやり直す。時間がかかる']];
  L.forEach((l,i)=>{const y=180+i*210,a=out(seg(u,.5+i*3.4,1.1+i*3.4));card(60,y-80,1160,160,l[2],a,0);txt(l[0],90,y-46,24,l[2],{al:'left',w:900,a});
    const n=l[3].length,w=n===3?290:[190,190,330,190][0];
    const X=n===3?[300,640,980]:[250,500,810,1110],Wd=n===3?[200,220,200]:[150,170,360,170];
    l[3].forEach((b,j)=>{const c=seg(u,1.2+i*3.4+j*.6,1.8+i*3.4+j*.6);vNb(X[j],y+14,Wd[j],56,b[0],j===1?l[2]:(j===n-1?GREEN:TEAL),c,{size:j===2&&n===4?15:17});if(j<n-1)arrow(X[j]+Wd[j]/2+6,y+14,X[j+1]-Wd[j+1]/2-6,y+14,DIM,{a:c,lw:3})})});
  pill('ハンドオーバーが出ないのは、異常とは限らない',640,640,GOLD,{a:seg(u,8.8,9.4),size:19});
  pill('移る手段は4つ。どれを使うかは、端末の能力、N26、事業者の設定、無線の状態で決まる',640,596,TEAL,{a:seg(u,10.6,11.2),size:16})},'cool');
cap(.5,6.6,'N26があれば、ハンドオーバーでLTEへ移る。N26がなければ、リダイレクトで移り、端末がLTEでやり直す。');cap(6.9,12.5,'やり直す分、時間がかかる。ハンドオーバーが出ないのは、異常とは限らない。');ev(1.2,'tick');ev(4.6,'tick');ev(8.8,'ok');

// 8 通話のあと
scene(11,'通話のあと、5G へ戻るか',TAGV,(u,d,t)=>{bgPlant(t);
  const Y=250,ph=[['5G で発信',60,330,GREEN],['LTE で通話（VoLTE）',340,720,GOLD],['通話のあと',730,1000,TEAL]];
  ph.forEach((p,i)=>{const a=seg(u,.5+i*1.2,1.2+i*1.2);rr(p[1],Y,p[2]-p[1],64,10,{fill:p[3],a:a*.3});rr(p[1],Y,p[2]-p[1],64,10,{stroke:p[3],lw:2.5,a});txt(p[0],(p[1]+p[2])/2,Y+32,19,INK,{w:900,a})});
  const a=seg(u,4.4,5);rr(1010,Y,170,64,10,{fill:'rgba(8,16,30,.95)',stroke:RED,lw:2.5,a});txt('LTE に残る？',1095,Y+32,17,RED,{w:900,a});
  const b=seg(u,5.4,6);txt('5G に戻すかは、網の設定次第',640,Y+130,22,GOLD,{w:900,a:b});txt('アイドル時の優先順位の通知、または、接続中のハンドオーバー',640,Y+168,17,INK,{w:700,a:b});
  const c=seg(u,7,7.6);rr(340,450,380,52,26,{fill:'rgba(6,12,24,.94)',stroke:BLUE,lw:2.5,a:c});txt('通話中に IMS-VoPS の値が変わる',530,476,16,BLUE,{w:900,a:c});
  txt('進行中の通話には影響しない。次の通話から',640,548,19,INK,{w:700,a:seg(u,8,8.6)});
  pill('LTE に残り続けるときは、戻すための設定を疑う',640,630,TEAL,{a:seg(u,9.4,10),size:19})},'deep');
cap(.5,6.6,'通話が終わっても、端末がLTEに残ることがある。5Gへ戻すかどうかは、網の設定しだいだ。');cap(6.9,10.6,'通話中に音声の対応の値が変わっても、進行中の通話には影響しない。次の通話から変わる。');ev(4.4,'tick');ev(7,'tick');ev(9.4,'ok');

// 9 4G との対応
scene(12,'4G の落ち先と、5G の落ち先',TAGV,(u,d,t)=>{bgPlant(t);
  const R=[['4G',[['LTE で音声ができない',DIM],['CSFB',GOLD],['2G・3G の回線交換へ',RED]],0],['5G',[['NR で音声が使えない',DIM],['EPS フォールバック',GREEN],['IMS 音声のまま、LTE の VoLTE へ',GREEN]],1]];
  R.forEach((r,i)=>{const y=200+i*190,a=out(seg(u,.5+i*3,1.1+i*3));card(60,y-70,1160,140,r[1][2][1],a,0);txt(r[0],110,y,38,r[1][2][1],{w:900,a});
    const X=[360,700,1030],Wd=[260,230,330];r[1].forEach((b,j)=>{const c=seg(u,1+i*3+j*.7,1.6+i*3+j*.7);vNb(X[j],y,Wd[j],64,b[0],b[1],c,{size:j===2&&i===1?16:18});if(j<2)arrow(X[j]+Wd[j]/2+6,y,X[j+1]-Wd[j+1]/2-6,y,DIM,{a:c,lw:3})})});
  pill('CSFB は「回線交換へ」。EPS フォールバックは「VoLTE へ」',640,600,GOLD,{a:seg(u,8,8.6),size:20});
  pill('4G の QCI 1・QCI 5 が、5G では 5QI 1・5QI 5',640,652,TEAL,{a:seg(u,9.6,10.2),size:17})},'road');
cap(.5,7.4,'4Gでは、LTEで音声ができないと、2Gや3Gの回線交換へ落ちた。5Gでは、落ちる先も、IMS音声のままのLTEだ。');cap(7.7,11.5,'つまり、CSFBは回線交換へ。EPSフォールバックはVoLTEへ。');ev(1.6,'tick');ev(4.6,'ok');ev(8,'ok');

scene(14,'',TAGV,(u,d,t)=>{endcard(u,t,'5Gの音声は、IMSの上。','そのまま話すか、4Gへ移って話すか')},'bright');
cap(.8,6.5,'5Gのまま話すか、通話のときだけ4Gへ移るか。どちらでも、通話を運ぶのはIMSだ。');ev(2,'big');
