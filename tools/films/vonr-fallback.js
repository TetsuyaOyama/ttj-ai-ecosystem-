const TAGV=['VOICE ON 5G',GREEN];
// ---------- 部品（この作品だけで使う） ----------
function vMini(cx,gy,sc,o={}){x.save();x.translate(cx,gy);x.scale(sc,sc);car(0,0,Object.assign({lights:0},o));x.restore()}
function vNb(cx,cy,w,h,label,col,a=1,o={}){rr(cx-w/2,cy-h/2,w,h,12,{fill:'rgba(8,16,30,.95)',stroke:col,lw:o.lw||2.5,a,glow:o.glow?col:null});txt(label,cx,cy-(o.sub?11:0),o.size||19,INK,{w:900,a});if(o.sub)txt(o.sub,cx,cy+15,o.ss||14,o.sc||col,{w:700,a})}
function vfPhone(px,py,a=1,o={}){const c=o.col||GOLD;rr(px-28,py-50,56,100,11,{fill:'#0b1730',stroke:c,lw:3,a,glow:o.glow?c:null});rr(px-21,py-40,42,68,4,{fill:o.screen||'#111c30',a});circ(px,py+40,4,DIM,{a})}
function vfBars(px,py,t,col,a=1,amp=1){for(let i=0;i<5;i++){const h=8+Math.abs(Math.sin(t*7+i*1.7))*30*amp;rr(px+i*11-27,py-h/2,7,h,3,{fill:col,a})}}
function vfBlk(px,py,col,a=1){rr(px-17,py-13,34,26,6,{fill:'#0b1730',stroke:col,lw:2.2,a,glow:col,blur:8});for(let k=0;k<3;k++){const h=7+((k*5)%3)*4;rr(px-9+k*8,py-h/2,4,h,2,{fill:col,a})}}
function vfLane(x1,x2,y,col,a=1,h=28,o={}){if(x2-x1<4)return;rr(x1,y-h/2,x2-x1,h,h/2,{fill:col,a:a*.18});rr(x1,y-h/2,x2-x1,h,h/2,{stroke:col,lw:2.5,a,glow:o.noglow?null:col,blur:10,dash:o.dash})}
function vfTok(px,py,a=1,col=GOLD){circ(px,py,27,'#0b1730',{a});circ(px,py,27,col,{stroke:1,lw:3,a,glow:col});rr(px-9,py-14,18,28,4,{stroke:col,lw:2.5,a})}
function vfTrack(k,a=1){const L=['5Gで発信','LTEで通話（VoLTE）','通話のあと'],X=[340,640,940],y=660;for(let i=0;i<3;i++){if(i<2)line(X[i]+14,y,X[i+1]-14,y,i<k?GOLD:'#2c3850',3,{a});circ(X[i],y,i===k?9:6,i===k?GOLD2:i<k?GOLD:'#2c3850',{a,glow:i===k?GOLD:null});txt(L[i],X[i],y+26,i===k?19:17,i===k?GOLD2:DIM,{w:i===k?900:700,a})}}
function vfNote(a=1){txt('図は説明用のイメージ',1240,700,14,DIM,{al:'right',w:700,a})}
function vfSign(cx,cy,w,h,main,sub,col,a=1){rr(cx-w/2,cy-h/2,w,h,14,{fill:'rgba(8,16,30,.96)',stroke:col,lw:3,a,glow:col,blur:14});txt(main,cx,cy-(sub?9:0),22,col,{w:900,a});if(sub)txt(sub,cx,cy+17,14,DIM,{w:700,a})}
const vfL=(a,b,k)=>a+(b-a)*k;
const VA=250,VB=1030;

// ===== 1 題 =====
scene(6,'',TAGV,(u,d,t)=>{bgRoad(t);const a=seg(u,.6,1.6);
  tower(VA,540,210,'5G の基地局',{col:GREEN,a});tower(VB,540,210,'4G の基地局',{col:GOLD,a});vMini(640,540,.55,{a});
  waves([647,454],[VA,330],t,GREEN,.6*a,2);
  title('5Gの音声','そのまま話すか、4Gへ移って話すか',a,{y:290,size:84,k:'VOICE ON 5G'})},'cool');
cap(1,5.6,'5Gの網で、電話はどうかけるのか。5Gのまま話すのか、4Gへ移るのか。');ev(.6,'ding');

// ===== 2 入口：声を刻んで運ぶ。昔の道は、5Gにない =====
scene(10,'声は、パケットに刻んで運ぶ',TAGV,(u,d,t)=>{bgPlant(t);
  const L=[150,420],R=[1130,420],aa=seg(u,.2,.9);
  vfPhone(L[0],L[1],aa,{col:GOLD,glow:u>.8&&u<8.5});
  const rl=seg(u,6.8,7.4);vfPhone(R[0],R[1],aa,{col:rl>0?GREEN:GOLD,glow:rl>0,screen:rl>0?'#183a2c':null});
  if(u>.8)vfBars(262,L[1],t,GOLD,seg(u,.8,1.4));
  if(rl>0)vfBars(1020,R[1],t,GREEN,rl);
  // 昔の電話の道：途中で切れている
  const oa=seg(u,1,1.8);
  path([[310,440],[350,515],[580,515]],oa,DIM,5,{a:.9,dash:[10,9]});
  path([[760,515],[960,515],[1010,440]],oa,DIM,5,{a:.5,dash:[10,9]});
  if(oa>0){line(580,495,580,545,DIM,4,{a:oa});line(760,495,760,545,DIM,4,{a:oa});txt('昔の電話の道（回線交換）',420,560,19,DIM,{w:700,a:oa})}
  for(let i=0;i<5;i++){const st=1.8+i*.5,p=(u-st)/2;if(p<=0||p>=1||u>4.8)continue;let px,py,al=1;if(p<.7){px=350+p/.7*225;py=515}else{const f=(p-.7)/.3;px=580+f*40;py=515+f*f*150;al=1-f}circ(px,py,8,GOLD,{glow:GOLD,a:al})}
  const xr=seg(u,3.4,3.9);if(xr>0){line(645,480,695,530,RED,7,{a:xr});line(695,480,645,530,RED,7,{a:xr});pill('5Gのコアには、この道がない',670,612,RED,{a:xr,size:20})}
  // パケットの道（IMS）
  const g=seg(u,4.8,5.8);vfLane(330,330+(950-330)*g,330,GREEN,1,56);
  txt('パケットの道（IMS）',640,282,22,GREEN,{w:900,a:seg(u,5.2,5.8)});
  path([[300,404],[336,352]],g,GREEN,4,{a:.8});path([[944,352],[1000,396]],seg(u,5.8,6.8),GREEN,4,{a:.8});
  if(u>5.4){const f=seg(u,5.4,6);for(let i=0;i<5;i++){const p=((t*.2)+i/5)%1,px=350+p*580;vfBlk(px,330,GREEN,Math.min(1,p*8,(1-p)*8)*f)}}
  txt('声を小さく刻んで送る',330,372,17,GREEN,{w:700,al:'left',a:seg(u,5.2,5.8)});
  pill('5Gの音声は、IMSの上のパケットだけ',640,660,GOLD,{a:seg(u,7.8,8.4),size:21})},'warm');
cap(.5,4.6,'昔の電話は、専用の道（回線交換）を通った。5Gのコアに、その道はない。');cap(4.9,9.4,'5Gでは、声を小さく刻んで、パケットの道（IMS）で運ぶ。');ev(1.8,'tick');ev(3.4,'no');ev(5,'whoosh');ev(6.8,'ok');

// ===== 3 3つの方法：無線 × コア の平面を、駒が動く =====
scene(12,'音声の方法は3つ：無線とコアの組み合わせ',TAGV,(u,d,t)=>{bgPlant(t);
  const CX=[620,970],CY=[345,530],cw=330,ch=166,a0=seg(u,.3,1);
  txt('無線',CX[0]-205,226,16,DIM,{w:700,a:a0,al:'right'});
  txt('5G（NR）',CX[0],226,24,GREEN,{w:900,a:a0});txt('4G（LTE）',CX[1],226,24,GOLD,{w:900,a:a0});
  txt('コア',CX[0]-205,CY[0]-40,16,DIM,{w:700,a:a0,al:'right'});txt('5G用',CX[0]-205,CY[0]-12,26,GREEN,{w:900,a:a0,al:'right'});txt('（5GC）',CX[0]-205,CY[0]+18,17,DIM,{w:700,a:a0,al:'right'});
  txt('コア',CX[0]-205,CY[1]-40,16,DIM,{w:700,a:a0,al:'right'});txt('4G用',CX[0]-205,CY[1]-12,26,GOLD,{w:900,a:a0,al:'right'});txt('（EPC）',CX[0]-205,CY[1]+18,17,DIM,{w:700,a:a0,al:'right'});
  // [列,行,色,上の文字,下の文字,点灯開始]
  const cells=[[0,0,GREEN,'5Gのまま話す','VoNR',1.4],[1,1,GOLD,'通話のときだけ4Gへ','EPSフォールバック',4.3],[1,0,BLUE,'無線だけ4Gにする','RATフォールバック',7.2],[0,1,DIM,'','',0]];
  cells.forEach(c=>{const px=CX[c[0]]-cw/2,py=CY[c[1]]-ch/2,on=c[5]>0,lit=on?seg(u,c[5],c[5]+.5):0;
    rr(px,py,cw,ch,16,{fill:on?mix('#0a1526',c[2],.06+.16*lit):'rgba(8,16,30,.4)',stroke:c[2],lw:on?2+lit*1.5:1.5,a:a0*(on?.35+.65*lit:.45),glow:lit>0?c[2]:null,blur:16,dash:on?null:[6,8]});
    if(on){txt(c[3],CX[c[0]],CY[c[1]]-34,26,INK,{w:900,a:lit});txt(c[4],CX[c[0]],CY[c[1]]+4,c[4].length>6?22:34,c[2],{w:900,a:lit})}});
  // 通話の駒
  const TO=[118,52],P0=[CX[0]+TO[0],CY[0]+TO[1]],P1=[CX[1]+TO[0],CY[1]+TO[1]],P2=[CX[1]+TO[0],CY[0]+TO[1]];let pos=P0,pa=1,col=GREEN,tr=null;
  if(u<4.4){pos=P0}
  else if(u<6.8){const k=ease(seg(u,4.4,6));pos=[vfL(P0[0],P1[0],k),vfL(P0[1],P1[1],k)];col=GOLD;tr=[P0,pos,GOLD];pa=1-seg(u,6.5,6.8)}
  else{pa=seg(u,6.9,7.3);if(u<7.6)pos=P0;else{const k=ease(seg(u,7.6,8.8));pos=[vfL(P0[0],P2[0],k),vfL(P0[1],P2[1],k)];col=BLUE;tr=[P0,pos,BLUE]}}
  if(tr)line(tr[0][0],tr[0][1],tr[1][0],tr[1][1],tr[2],4,{a:.35*pa,dash:[2,9]});
  vfTok(pos[0],pos[1],a0*pa,col);
  pill('どの方法でも、通話の制御は IMS',640,652,TEAL,{a:seg(u,10,10.6),size:20})},'cool');
cap(.5,4.2,'5Gの音声は、無線とコアの組み合わせで、3通りある。');cap(4.4,7,'通話のときだけ4Gへ移るのが、EPSフォールバックだ。');cap(7.2,11.6,'無線だけ4Gにして、コアは5Gのままにする方法もある。');ev(1.4,'tick');ev(4.4,'whoosh');ev(7.6,'whoosh');ev(10,'ok');

// ===== 4 IMS-VoPS：この登録エリアで、音声は使えるか =====
scene(11,'この網で音声は使えるか：IMS-VoPS',TAGV,(u,d,t)=>{bgRoad(t);
  const A=[215,640,1065],val=[1,0,1],rev=[1.8,3.6,6],k=clamp((u-1.2)/6.8),cx=110+k*1060;
  line(430,175,430,540,DIM,2,{dash:[5,9],a:seg(u,.3,.9)});line(850,175,850,540,DIM,2,{dash:[5,9],a:seg(u,.3,.9)});
  A.forEach((ax,i)=>{const g=out(seg(u,.3+i*.2,.9+i*.2)),c=val[i]?GREEN:RED;tower(ax,540,170,'',{col:c,a:g});
    const r=seg(u,rev[i],rev[i]+.5);
    txt('登録エリア '+'ABC'[i],ax,196,16,DIM,{w:700,a:g});
    if(r<=0)vfSign(ax,244,230,64,'？','IMS-VoPS',DIM,g);
    else vfSign(ax,244,230,64,val[i]?'音声：対応':'音声：非対応','IMS-VoPS',c,1);
    // 網が値を端末へ伝える
    const pk=seg(u,rev[i]-.8,rev[i]);if(pk>0&&pk<1){const q=along([[ax,372],[cx,440]],pk);circ(q[0],q[1],8,c,{glow:c,blur:20});circ(q[0],q[1],3.5,'#fff')}});
  vMini(cx,540,.5);
  if(u>4.2&&u<7)pill('ここは非対応。VoLTEや3G／2Gへ移ることを考える',640,640,RED,{a:seg(u,4.2,4.8)*(1-seg(u,6.4,7)),size:18});
  pill('エリアごとに値が決まる。移動すると、値が変わる',640,640,TEAL,{a:seg(u,8,8.6),size:19})},'deep');
cap(.5,3.5,'登録のとき、網は「この登録エリアで音声が使えるか」を伝える。これがIMS-VoPSだ。');cap(3.7,7.8,'エリアで対応が違えば、移動で値は変わる。非対応なら、端末は別の道を考える。');cap(8,10.6,'5Gのままでも、4Gへ移してでも、音声ができれば「対応」だ。');ev(1.8,'tick');ev(3.6,'no');ev(6,'ok');

// ===== 5 VoNR の発信：呼び出しは、音声の道の用意を待つ =====
scene(12,'VoNR の発信：呼び出しは、道の用意を待つ',TAGV,(u,d,t)=>{bgPlant(t);
  const PH=[110,430],PC=[520,230],PF=[800,230],SM=[1080,230],yS=365,yV=490,a=seg(u,.3,1);
  vfPhone(PH[0],PH[1],a,{col:GOLD,glow:u>9});
  vNb(PC[0],PC[1],220,80,'IMSの入口',GREEN,a,{sub:'P-CSCF',size:21});vNb(PF[0],PF[1],220,80,'ポリシーの係',BLUE,a,{sub:'PCF',size:21});vNb(SM[0],SM[1],220,80,'セッションの係',GOLD,a,{sub:'SMF',size:21});
  const SIP=[[PC[0],PC[1]+40],[PC[0],yS],[200,yS]];
  line(PC[0]+110,PC[1],PF[0]-110,PF[1],DIM,2,{dash:[4,8],a:.6});line(PF[0]+110,PF[1],SM[0]-110,SM[1],DIM,2,{dash:[4,8],a:.6});
  line(200,yS,PC[0],yS,'rgba(147,160,181,.35)',2,{dash:[4,8],a});line(PC[0],PC[1]+40,PC[0],yS,'rgba(147,160,181,.35)',2,{dash:[4,8],a});
  txt('呼び出しの返事（SIP）',(200+PC[0])/2+60,yS+30,17,GREEN,{w:700,a:seg(u,3.4,4)*(1-seg(u,9.4,9.9))});
  if(u>.9&&u<2.5)vfPk([[PH[0]+20,PH[1]-52],[PC[0]-40,PC[1]+40]],seg(u,.9,2.5),'呼び出し（SIP）',GREEN,60,-30);
  if(u>2.9&&u<4.4)vfPk([[PC[0]+110,PC[1]],[PF[0]-110,PF[1]]],seg(u,2.9,4.4),'音声です。この速さで',BLUE,0,54);
  if(u>4.6&&u<6)vfPk([[PF[0]+110,PF[1]],[SM[0]-110,SM[1]]],seg(u,4.6,6),'ルールにして渡す',GOLD,0,54);
  // 音声用の道
  const VP=[[SM[0],SM[1]+40],[SM[0],yV],[190,yV]],vg=seg(u,6,8.4);
  if(vg<1)path(VP,1,DIM,3,{a:seg(u,.8,1.6)*.5,dash:[8,9]});
  if(vg<1)txt('音声用の道は、まだない',640,yV+36,18,DIM,{w:700,a:seg(u,.8,1.6)*(1-seg(u,6,6.6))});
  path(VP,vg,GOLD,26,{a:.2});path(VP,vg,GOLD,3,{a:1,glow:GOLD});
  if(vg>0&&vg<1){const q=along(VP,vg);circ(q[0],q[1],9,'#fff',{glow:GOLD,blur:24})}
  txt('音声用の道（5QI 1）',640,yV+40,21,GOLD,{w:900,a:seg(u,7,7.6)});
  // 呼び出しの返事は、門で待つ
  const open=seg(u,8.4,9),gx=300;
  if(u>3.2){const ga=seg(u,3.2,3.8);rr(gx-6,yS-52-open*70,12,104,4,{fill:open>0?GREEN:RED,a:ga*(1-open*.5),glow:open>0?GREEN:RED,blur:12})}
  const pg=u<8.4?seg(u,3.2,4.8)*.62:.62+.38*seg(u,8.8,9.8);
  if(u>3.2&&u<10){const q=along(SIP,pg),bob=u>5&&u<8.8?Math.sin(t*9)*3:0;circ(q[0],q[1]+bob,9,GREEN,{glow:GREEN,blur:22});circ(q[0],q[1]+bob,4,'#fff');if(u>5&&u<8.6)pill('道の用意を待つ',q[0]+110,q[1]-44,RED,{size:17,a:seg(u,5,5.5)})}
  if(u>9.4){for(let k=0;k<3;k++){const q=((u-9.4)*.8+k/3)%1;ring(PH[0],PH[1],36+q*50,GOLD,(1-q)*.7,3)}pill('呼び出しが進む',PH[0]+50,PH[1]+92,GOLD,{a:seg(u,9.4,9.9),size:18})}
  pill('呼び出しの進みと、道の用意が揃って、はじめて進む',640,656,GOLD,{a:seg(u,10.2,10.8),size:20})},'road');
cap(.5,5.5,'端末が呼び出し（SIP）を送る。IMSの入口は、音声だとPCFに伝える。');cap(5.7,8.6,'PCFがルールにしてSMFへ渡す。SMFが、音声用の道（5QI 1）を作る。');cap(8.8,11.6,'呼び出しの進みと、この道の用意が揃って、はじめて先へ進む。');ev(1.2,'tick');ev(3,'tick');ev(4.8,'tick');ev(8.4,'ok');ev(9,'ding');

// ===== 6 EPS フォールバック(上)：断られた。障害に見える =====
function vfPk(pts,p,label,col,dx=0,dy=34){if(p<=0||p>=1)return;const q=along(pts,ease(p));circ(q[0],q[1],9,col,{glow:col,blur:22});circ(q[0],q[1],4,'#fff');if(label)pill(label,q[0]+dx,q[1]+dy,col,{size:17})}
function vfFbBase(t,cx){tower(VA,540,210,'5G の基地局（gNB）',{col:GREEN});tower(VB,540,210,'4G の基地局',{col:GOLD});vNb(640,215,250,70,'コア（5GC）',GOLD,1,{size:21});vMini(cx,540,.5)}
function vfLog(y,l1,c1,l2,c2,a=1){rr(190,y,900,92,12,{fill:'rgba(6,12,24,.96)',stroke:DIM,lw:2,a});txt('N2 のトレース（応答）',210,y+20,15,DIM,{al:'left',w:700,a});txt(l1,210,y+47,22,c1,{al:'left',w:900,a});txt(l2,210,y+74,19,c2,{al:'left',w:700,a})}
scene(10,'EPS フォールバック：断られた',TAGV,(u,d,t)=>{bgRoad(t);
  vfFbBase(t,VA+60);waves([VA+66,470],[VA,330],t,GREEN,.6,2);
  if(u>1&&u<3.2)vfPk([[525,262],[VA+10,335]],seg(u,1,3.2),'音声用の道を作れ',GOLD,40,34);
  if(u>3.6&&u<5.6)vfPk([[VA+10,335],[525,262]],seg(u,3.6,5.6),'断る',RED,-70,26);
  const r=seg(u,5.4,6);if(r>0){for(let k=0;k<2;k++){const q=((u-5.4)*.9+k/2)%1;ring(VA,330,30+q*70,RED,(1-q)*r,4)}txt('×',VA+34,236,60,RED,{w:900,a:r,glow:RED})}
  if(u>6.2)vfLog(596,'応答：失敗（音声用のフローを、作れなかった）',RED,'原因：？',DIM,seg(u,6.2,6.8));
  if(u>8)pill('障害に見える。でも、原因の欄を読むと',640,330,GOLD,{a:seg(u,8,8.6),size:20})},'tense');
cap(.5,5.6,'5Gが音声に対応していないとき。音声用の道を作る依頼を、基地局が断る。');cap(6,9.6,'トレースには「失敗」と出る。障害に見える。原因の欄は？');ev(1,'whoosh');ev(3.6,'no');ev(5.4,'alarm');

// ===== 6b EPS フォールバック(下)：断るのは、移る合図 =====
scene(12,'EPS フォールバック：断るのは、正常な動き',TAGV,(u,d,t)=>{bgRoad(t);
  const k=ease(seg(u,6,9.2)),cx=VA+60+k*(VB-VA-120),sig=seg(u,3,3.8);
  vfFbBase(t,cx);
  if(u<6)waves([cx+6,470],[VA,330],t,GREEN,.6,2);else if(k>.6)waves([cx+6,470],[VB,330],t,GOLD,.8,2);
  const c=mix('#F0756A','#D9B84A',sig);
  if(u<9.6){txt(sig<.5?'×':'→',VA+34,236,60,c,{w:900,a:1-seg(u,9,9.6),glow:c});if(sig>0)pill('LTEへ移る合図',VA+44,300,GOLD,{a:sig*(1-seg(u,4,4.3)),size:17})}
  vfLog(596,'応答：失敗（音声用のフローを、作れなかった）',RED,'原因：',DIM,seg(u,.2,.7));
  if(u>2.2&&u<4.6){const pu=.5+.5*Math.sin(t*8);rr(282,652,590,36,8,{stroke:GOLD,lw:3,a:seg(u,2.2,2.6)*(1-seg(u,4,4.6))*(.6+.4*pu),glow:GOLD,blur:16})}
  if(u>1){const q=seg(u,1,1.8);txt('IMS voice EPS fallback or RAT fallback triggered',290,670,19,GOLD,{al:'left',w:700,a:q,glow:GOLD,blur:8})}
  if(u>4.2&&u<6)vfPk([[VA+10,335],[cx,470]],seg(u,4.2,6),'LTEへ移れ',GOLD,60,-34);
  if(k>.98){const b=seg(u,9.2,9.8);pill('LTE で VoLTE に切りかわる',VB,300,GOLD,{a:b,size:19,glow:GOLD});for(let q=0;q<2;q++){const p=((u-9.2)*.7+q/2)%1;ring(cx+8,440,50+p*26,GOLD,(1-p)*b*.6,3)}}
  if(u>10)pill('断るのは、障害ではなく、正常な動き',600,330,GREEN,{a:seg(u,10,10.6),size:21})},'tense');
cap(.5,3.6,'原因の欄には、EPSフォールバックの合図、と書いてある。');cap(4,11.6,'この合図で、端末はLTEへ移り、VoLTEに切りかわる。断るのは、正常な動きだ。');ev(1,'tick');ev(3,'ok');ev(6,'whoosh');ev(9.2,'ok');

// ===== 7 N26 あり・なし：同じ時間で、片方だけ目盛りが進む =====
function vfRow(u,t,gy,on,tEnd,mode){
  const x0=190,x1=1090,s0=1.4,bx=[400,880],by=gy-92;
  tower(150,gy,110,'',{col:GREEN});tower(1130,gy,110,'',{col:GOLD});txt('5G',150,gy+22,16,DIM,{w:700});txt('4G',1130,gy+22,16,DIM,{w:700});
  line(x0-40,gy+4,x1+40,gy+4,'#1d2940',12);line(x0-40,gy+4,x1+40,gy+4,'rgba(245,241,227,.25)',2,{dash:[16,14]});
  vNb(bx[0],by,190,52,'5G側のコア',GREEN,1,{size:20});vNb(bx[1],by,190,52,'4G側のコア',GOLD,1,{size:20});
  let cx,al=1;
  if(on){line(bx[0]+95,by,bx[1]-95,by,GREEN,4,{glow:GREEN});txt('N26',640,by-20,19,GREEN,{w:900})}
  else{line(bx[0]+95,by,610,by,DIM,3,{dash:[5,7]});line(670,by,bx[1]-95,by,DIM,3,{dash:[5,7]});line(625,by-12,655,by+12,RED,5);line(655,by-12,625,by+12,RED,5);txt('N26 なし',640,by-24,18,RED,{w:900})}
  if(mode===0){const k=ease(seg(u,s0,s0+3.4));cx=x0+k*(x1-x0-40);if(u>s0+1&&u<s0+3.4){const q=along([[bx[0]+95,by],[bx[1]-95,by]],(u-s0-1)/2.4);circ(q[0],q[1],7,GREEN,{glow:GREEN,blur:16})}}
  else{cx=x0+ease(seg(u,s0,s0+3.2))*(560-x0);if(u>s0+3.2)cx=560+ease(seg(u,s0+3.8,s0+4.8))*(x1-40-560);if(u>s0+3.2&&u<s0+4.8)al=.55}
  vMini(cx,gy,.38,{a:al});
  if(mode===1){
    if(u>s0+3.2&&u<s0+4.6)pill('リダイレクト：行き先を教えて手放す',640,gy-52,RED,{size:15,a:seg(u,s0+3.2,s0+3.5)*(1-seg(u,s0+4.2,s0+4.6))});
    if(u>s0+4.8&&u<tEnd){x.save();x.strokeStyle=GOLD;x.lineWidth=5;x.lineCap='round';x.shadowColor=GOLD;x.shadowBlur=8;x.beginPath();x.arc(cx,gy-86,20,t*6,t*6+4.2);x.stroke();x.restore();txt('4G側でやり直し（TAU）',cx-30,gy-122,16,GOLD,{w:900})}}
  const full=8.2,el=clamp(Math.min(u,tEnd)-s0,0,full);rr(400,gy+38,500,14,7,{stroke:DIM,lw:1.5});rr(400,gy+38,500*el/full,14,7,{fill:mode===1&&u>=tEnd-.1?RED:GREEN,a:.9});txt('かかった時間',384,gy+46,18,DIM,{al:'right',w:700});
  if(u>=tEnd)pill('LTE で VoLTE',cx-30,gy-86,GOLD,{size:16,a:seg(u,tEnd,tEnd+.4)})}
scene(12,'LTE への移り方：N26 の有無',TAGV,(u,d,t)=>{bgPlant(t);
  txt('N26 あり：ハンドオーバーで、つなぎ替える',640,190,25,GREEN,{w:900,a:seg(u,.3,.9)});
  txt('N26 なし：リダイレクトで移り、4G側でやり直す',640,426,25,GOLD,{w:900,a:seg(u,.3,.9)});
  vfRow(u,t,338,true,5,0);vfRow(u,t,590,false,9.2,1);
  vfNote(seg(u,1.4,2));
  pill('ハンドオーバーが出ないのは、異常とは限らない',640,676,GOLD,{a:seg(u,10,10.6),size:19})},'cool');
cap(.5,5,'N26があれば、ハンドオーバーで、なめらかに4Gへ移る。');cap(5.3,9.6,'N26がなければ、リダイレクトで移り、4G側でやり直す。時間がかかる。');cap(9.8,11.8,'ハンドオーバーが出ないのは、異常とは限らない。');ev(1.4,'whoosh');ev(4.8,'ok');ev(9.2,'ok');

// ===== 8 通話のあと：途中で値が変わっても通話は続く。そして、戻る =====
scene(11,'通話のあと、5G へ戻るか',TAGV,(u,d,t)=>{bgPlant(t);
  const Y5=340,YL=510,P=[[90,Y5],[250,Y5],[350,YL],[900,YL],[1000,Y5],[1150,Y5]],a=seg(u,.2,.8);
  vfLane(40,1240,Y5,GREEN,a*.6,34,{noglow:1});vfLane(340,910,YL,GOLD,a*.7,34,{noglow:1});
  path([[250,Y5],[350,YL]],a,GOLD,3,{a:.7,dash:[6,8]});
  const back=seg(u,5.4,6);path([[900,YL],[1000,Y5]],a,back>0?GREEN:DIM,back>0?5:3,{a:back>0?1:.6,dash:back>0?null:[6,8]});
  txt('5G',70,Y5-36,20,GREEN,{w:900,al:'left',a});txt('LTE（VoLTE）',340,YL+46,20,GOLD,{w:900,al:'left',a});
  const flip=seg(u,4,4.6),sc=flip<.5?GREEN:RED;
  vfSign(640,226,330,66,flip<.5?'音声：対応':'音声：非対応',flip>0&&flip<1?'（値が変わった）':'IMS-VoPS',sc,a);
  const p=seg(u,.6,8.4),q=along(P,p);vfTrack(p<.2?0:p<.69?1:2,a);
  vMini(q[0],q[1]+14,.42);
  const onL=p>.2&&p<.69;
  if(onL){vfBars(q[0]+100,q[1]-62,t,GOLD,1);for(let k=0;k<2;k++){const r=((t*.8)+k/2)%1;ring(q[0]+100,q[1]-62,30+r*18,GOLD,(1-r)*.4,2)}}
  if(u>4.7&&u<6.4)pill('いまの通話は、そのまま続く',640,590,TEAL,{a:seg(u,4.7,5.2)*(1-seg(u,5.9,6.4)),size:19});
  if(u>6.4&&u<8.4)pill('通話おわり。戻すかは、網の設定しだい',640,590,GOLD,{a:seg(u,6.4,6.9)*(1-seg(u,7.9,8.4)),size:18});
  if(u>6.2&&u<9)txt('次の通話から、新しい値で選ぶ',640,272,17,DIM,{w:700,a:seg(u,6.2,6.8)});
  pill('LTEに残り続けるなら、戻すための設定を疑う',640,590,TEAL,{a:seg(u,9,9.6),size:19})},'deep');
cap(.5,4.8,'通話は、LTEの上で続く。途中で対応の値が変わっても、いまの通話に影響しない。');cap(5,10.6,'通話が終わっても、LTEに残ることがある。5Gへ戻すかは、網の設定しだいだ。');ev(2.6,'tick');ev(4,'tick');ev(6.4,'ok');

// ===== 9 落ち先のちがい：4G と 5G =====
scene(11,'4G の落ち先と、5G の落ち先',TAGV,(u,d,t)=>{bgPlant(t);
  const C=[320,960],ys=300,yl=520;
  line(640,190,640,640,'rgba(147,160,181,.25)',2,{dash:[4,9],a:seg(u,.2,.8)});
  txt('4G',C[0],206,48,GOLD,{w:900,a:seg(u,.2,.8),glow:GOLD});txt('5G',C[1],206,48,GREEN,{w:900,a:seg(u,.2,.8),glow:GREEN});
  vNb(C[0],ys,330,64,'LTEで音声ができない',DIM,seg(u,.6,1.2),{size:20});vNb(C[1],ys,330,64,'NRで音声が使えない',DIM,seg(u,.6,1.2),{size:20});
  const la=seg(u,1,1.6);
  rr(C[0]-190,yl-52,380,104,16,{fill:'rgba(30,12,12,.9)',stroke:RED,lw:3,a:la});txt('2G・3Gの回線交換へ',C[0],yl-12,24,INK,{w:900,a:la});txt('CSFB',C[0],yl+22,19,RED,{w:900,a:la});
  rr(C[1]-190,yl-52,380,104,16,{fill:'rgba(10,30,22,.92)',stroke:GREEN,lw:3,a:la,glow:GREEN,blur:14});txt('LTEのVoLTEへ',C[1],yl-12,24,INK,{w:900,a:la});txt('EPSフォールバック',C[1],yl+22,19,GREEN,{w:900,a:la});
  const fall=(cx,t0,col)=>{const f=seg(u,t0,t0+1.6);if(f<=0)return;const yy=ys+34+(yl-62-ys-34)*f*f,bn=seg(u,t0+1.6,t0+2.2),b=bn>0&&bn<1?Math.sin(bn*Math.PI)*12:0;
    path([[cx,ys+34],[cx,yl-52]],1,col,3,{a:.35,dash:[5,8]});vfTok(cx,yy-b,1,col)};
  fall(C[0],1.8,RED);fall(C[1],5,GREEN);
  if(u>3.8)pill('音声は、昔の回線交換に戻る',C[0],yl+92,RED,{a:seg(u,3.8,4.4),size:17});
  if(u>6.8){pill('IMS音声のまま、LTEへ',C[1],yl+92,GREEN,{a:seg(u,6.8,7.4),size:17});for(let k=0;k<2;k++){const r=((u-6.8)*.7+k/2)%1;ring(C[1],yl-64,32+r*34,GREEN,(1-r)*.5,2)}}
  pill('CSFBは「回線交換へ」。EPSフォールバックは「VoLTEへ」',640,660,GOLD,{a:seg(u,8.6,9.2),size:20})},'road');
cap(.5,4.8,'4Gでは、LTEで音声ができないと、2Gや3Gの回線交換へ落ちた。');cap(5,8.4,'5Gでは、落ちる先も、IMS音声のままのLTEだ。');cap(8.6,10.6,'CSFBは回線交換へ。EPSフォールバックはVoLTEへ。');ev(1.8,'down');ev(3.6,'no');ev(5,'whoosh');ev(6.6,'ok');ev(8.6,'ok');

scene(14,'',TAGV,(u,d,t)=>{endcard(u,t,'5Gの音声は、IMSの上。','そのまま話すか、4Gへ移って話すか')},'bright');
cap(.8,6.5,'5Gのまま話すか、通話のときだけ4Gへ移るか。どちらでも、通話を運ぶのはIMSだ。');ev(2,'big');
