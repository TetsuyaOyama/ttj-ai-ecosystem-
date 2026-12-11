// 音声の移行 — 回線交換からVoLTE、VoNRへ（通信の講義室 第5章）
// 筋：1 本の通話（クルマの通信機から、相手の電話へ）を、世代ごとに追う。舞台は同じ、道だけが引きかわる。
const TAG=['VOICE SHIFT','#F0756A'];
const VS={hot:'#F0756A',cs:'#9FB3D9',fb:'#F2A65A',vl:TEAL,sr:'#B79CF2',nr:GREEN};
const VY=400;

// 舞台の両端（クルマの通信機と、相手の電話）
function vs_ends(a,o){o=o||{};K.tcu(120,VY,{s:.9,label:'端末',sub:'クルマの通信機',a});K.phone(1160,VY,{s:.9,label:'相手',sub:'電話',a,bars:4})}
// つなぎ線を順に引く（g は全体の進み 0〜1）
function vs_pipes(links,g,col,a,t){links.forEach((L,i)=>{const p=clamp(g*links.length-i);if(p>0)pipe(L,p,col,{a,flow:p>=1?t:0})})}
// 道。kind：cs（回線交換）／vl（VoLTE）／nr（VoNR）。a=濃さ、g=引く進み、vo=声の粒の濃さ
function vs_road(kind,a,g,t,vo){
  if(a<=0)return;vo=vo||0;const Y=VY;
  if(kind==='cs'){
    vs_pipes([[[162,Y],[245,Y]],[[335,Y],[640,Y]],[[760,Y],[1105,Y]]],g,VS.cs,a,t);
    if(vo>0)K.flowDots([[162,Y],[1105,Y]],t,GOLD2,{n:9,speed:.2,r:5,a:vo*a});
    K.cell(290,Y,{s:.9,label:'基地局',sub:'2G/3G',a});
    K.server(700,Y,{s:.9,label:'MSC',sub:'回線を張る',a,t});
  }else if(kind==='vl'){
    K.zone(385,318,630,152,'IMS',VS.vl,{a:a*seg(g,.3,.6),fill:'rgba(63,200,200,.05)'});
    vs_pipes([[[162,Y],[245,Y]],[[335,Y],[405,Y]],[[555,Y],[615,Y]],[[765,Y],[825,Y]],[[995,Y],[1105,Y]]],g,VS.vl,a,t);
    if(vo>0)K.flowDots([[162,Y],[1105,Y]],t,GOLD2,{n:9,speed:.2,r:5,a:vo*a});
    K.cell(290,Y,{s:.9,label:'基地局',sub:'LTE',a});
    K.node(480,Y,150,70,'P-CSCF',{icon:'router',col:VS.vl,sub:'玄関',a});
    K.node(690,Y,150,70,'S-CSCF',{icon:'operator',col:VS.vl,sub:'交換手',a});
    K.node(910,Y,170,70,'相手網IMS',{icon:'cloud',col:VS.vl,a});
  }else if(kind==='nr'){
    K.zone(560,318,330,152,'IMS',VS.nr,{a:a*seg(g,.3,.6),fill:'rgba(143,211,166,.05)'});
    vs_pipes([[[162,Y],[245,Y]],[[335,Y],[590,Y]],[[810,Y],[1105,Y]]],g,VS.nr,a,t);
    if(vo>0)K.flowDots([[162,Y],[1105,Y]],t,GOLD2,{n:9,speed:.2,r:5,a:vo*a});
    K.cell(290,Y,{s:.9,label:'基地局',sub:'5G NR',a});
    K.node(700,Y,220,70,'IMS',{icon:'cloud',col:VS.nr,sub:'5G NR上の音声',a});
  }
}
// 小さな札（箱）
function vs_chip(s,cx,cy,col,a,size){size=size||18;const w=tw(s,size,700)+24;rr(cx-w/2,cy-19,w,38,10,{fill:'rgba(8,16,30,.92)',stroke:col,lw:2,a});txt(s,cx,cy+1,size,INK,{w:700,a});return w}

// ============================================================ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('night',t);
  const a=seg(u,.2,.9);
  K.tcu(250,470,{s:1.2,a});K.phone(1030,470,{s:1.2,a,bars:4});
  const C=[VS.cs,VS.fb,VS.vl,VS.sr,VS.nr],c=C[Math.floor(t*1.3)%5];
  K.link([[330,470],[950,470]],c,{k:seg(u,1,2.4),arrow:1});
  K.flowDots([[330,470],[950,470]],t,GOLD2,{n:8,a:seg(u,2.4,3)});
  title('音声の移行','回線交換からVoLTE、VoNRへ',seg(u,.4,1.4),{y:210,size:72,k:'通信の講義室 第5章',kc:VS.hot})},'cool');
cap(.6,5.6,'ひとつの通話が、世代ごとに、ちがう道を通ります。');ev(.5,'ping');ev(2.6,'whoosh');

// ============================================================ 2. つかみ
scene(9,'同じ「もしもし」の、道',TAG,(u,d,t)=>{K.bg('grid',t);
  K.qa(u,['同じ「もしもし」は、','昔も今も、同じ道を通る？'],{sub:'声の運び方は、世代ごとに変わった',col:VS.hot})},'cool');
cap(.6,6.2,'ひとつの通話は、昔も今も、同じ道を通っているのでしょうか。');
cap(6.5,8.8,'答えは、ちがいます。');ev(.8,'ding');ev(6.5,'tick');

// ============================================================ 3. CS
scene(14,'CS音声：MSCが回線を張る',TAG,(u,d,t)=>{K.bg('room',t,{dim:.3});
  const a=seg(u,.2,.8);
  txt('回線交換（CS）：電話網が運ぶ',640,150,30,VS.cs,{w:900,a:seg(u,.4,1.2),glow:VS.cs,blur:14});
  vs_ends(a);
  vs_road('cs',a,seg(u,2,6),t,seg(u,6.6,7.2));
  pill('MSCが回線を張る',700,305,VS.cs,{size:19,a:seg(u,3,3.6)});
  const pk=[[162,VY],[1105,VY]];packet(pk,seg(u,7.2,11),'もしもし',GOLD2);
  pill('2G／3Gの時代の方式',640,560,DIM,{size:18,a:seg(u,5.4,6)});
  K.stamp('停波とともに消滅へ',640,620,VS.cs,seg(u,11,11.8),{size:30});
  },'cool');
cap(.5,6.2,'昔の声は、回線交換。MSCが回線を張る方式でした。');
cap(6.5,10.6,'声は、その回線を通って、電話網が運びます。');
cap(10.9,13.8,'停波とともに、消えていきます。');ev(1,'tick');ev(3,'up');ev(6.6,'ok');ev(11,'thud');

// ============================================================ 4. CSFB
scene(15,'CSFB：発着信の瞬間だけ、落ちる',TAG,(u,d,t)=>{K.bg('room',t,{dim:.3});
  const a=seg(u,.2,.8);
  vs_ends(a);
  K.cell(290,VY-165,{s:.9,label:'基地局',sub:'LTE',a});
  // LTE にいる間（待ち受け）
  const lte=1-seg(u,4.6,5.2)*.75;
  K.link([[150,VY-40],[255,VY-135]],VS.vl,{k:seg(u,.8,1.6),a:lte});
  pill('LTE にいる',120,VY-165,VS.vl,{size:18,a:seg(u,1.2,1.8)*(1-seg(u,4.6,5.2))});
  // 発信
  const dp=seg(u,3.2,4.6);if(dp>0&&dp<1){const q=along([[120,VY-40],[255,VY-135]],ease(dp));circ(q[0],q[1],9,GOLD2,{glow:GOLD2,blur:22});circ(q[0],q[1],4,'#fff');pill('発信',q[0]+50,q[1]-30,GOLD,{size:18,a:Math.min(1,dp*6)})}
  // 落ちる
  vs_road('cs',seg(u,4.8,5.6),seg(u,5,8),t,seg(u,8.6,9.2));
  const dn=seg(u,4.8,5.6);if(dn>0){K.badge('↓',200,VY-60,VS.fb,{r:20,fill:1,a:dn});pill('3G／2Gへ落ちる',470,VY+62,VS.fb,{size:18,a:dn})}
  pill('発着信の瞬間だけ',640,VY-110,VS.fb,{size:20,a:seg(u,5.4,6)});
  packet([[162,VY],[1105,VY]],seg(u,9.2,12.6),'もしもし',GOLD2);
  pill('TS 23.272',1060,VY-130,DIM,{size:17,a:seg(u,10,10.6)});
  pill('VoLTE普及までの橋',640,600,VS.fb,{size:22,a:seg(u,12,12.8),glow:VS.fb});
  },'cool');
cap(.5,6.5,'LTEにいる端末は、電話の発着信の瞬間だけ、3Gや2Gへ「落ちる」。');
cap(6.8,11.8,'落ちた先では、いつもの回線交換で通話します。');
cap(12.1,14.9,'VoLTEが広まるまでの、橋です。');ev(1,'tick');ev(4,'up');ev(5,'down');ev(9,'ok');ev(12,'ding');

// ============================================================ 5. VoLTE の道
scene(14,'VoLTE：声が、IMSの上のデータになる',TAG,(u,d,t)=>{K.bg('grid',t);
  const k=seg(u,7,8.4)-seg(u,11.8,13.2);
  K.camTo(k,[640,360,1],[690,400,1.45],()=>{
    vs_ends(1);
    vs_road('cs',1-seg(u,.2,1.2),1,t,0);
    vs_road('vl',seg(u,1,1.8),seg(u,1.4,4.8),t,seg(u,5,5.6));
  });
  txt('VoLTE：IMSの上を、SIPで流れる',640,150,30,VS.vl,{w:900,a:seg(u,.6,1.4),glow:VS.vl,blur:14});
  pill('専用回線ではなく、優先制御されたIPパケット（QCI=1）',640,600,GOLD,{size:19,a:seg(u,6,6.8)});
  pill('IR.92',1130,150,DIM,{size:18,a:seg(u,9,9.6)});
  },'cool');
cap(.5,6,'VoLTEでは、声はIMSの上を、SIPで流れるデータになります。');
cap(6.4,10.8,'専用回線ではなく、優先して運ばれるIPパケットです。');
cap(11,13.8,'いまの主役です。');ev(1.5,'whoosh');ev(4.6,'ok');ev(7,'tick');

// ============================================================ 6. VoLTE 発信（K.seq）
const vs_seq=K.seq({x0:60,x1:1200,y0:92,y1:612,num:true,actors:[
  {id:'u',label:'端末',sub:'クルマ',col:TEAL,icon:'tcu'},
  {id:'p',label:'P-CSCF',sub:'玄関',col:VS.vl,icon:'router'},
  {id:'s',label:'S-CSCF',sub:'交換手',col:GOLD,icon:'operator'},
  {id:'r',label:'相手網IMS',col:VS.sr,icon:'cloud'}],
 msgs:[
  {t:1,from:'u',to:'p',label:'SIP REGISTER',note:'「私はここにいます」'},
  {t:3,from:'p',to:'s',label:'登録を転送'},
  {t:5,from:'s',to:'s',label:'IMS-AKA認証',note:'加入者DBと連携'},
  {t:7,from:'u',to:'u',label:'SIP INVITE',note:'宛先は tel URI'},
  {t:9,from:'s',to:'s',label:'番号を解析',note:'相手の網を解決'},
  {t:11,from:'s',to:'r',label:'INVITEを転送'},
  {t:13,from:'r',to:'r',label:'着信側を呼び出す'}]});
scene(19,'VoLTE発信の一手ずつ',TAG,(u,d,t)=>{K.bg('grid',t);vs_seq.draw(u,1,{});
  const w=seg(u,5.9,6.5);if(w>0)pill('ここまでが「待ち受け準備」',330,vs_seq.my(2)+8,GOLD,{size:17,a:w*(1-seg(u,8,8.6))});
  const ok=seg(u,15.2,16);if(ok>0){K.stamp('200 OK',330,650,GREEN,ok,{size:34});pill('声のパケットが流れ始める',780,650,GOLD,{size:20,a:seg(u,16.4,17)});K.burst(330,650,seg(u,15.4,16.2),GREEN,{r:50})}
  },'cool');
cap(.5,6.4,'まず端末がIMSに登録し、S-CSCFが認証します。ここまでが待ち受け準備。');
cap(6.8,13.6,'発信するとINVITEが飛びます。S-CSCFが番号を解析し、相手の網へ。');
cap(14,18.8,'相手が出ると200 OK。声のパケットが流れ始めます。');ev(1,'up');ev(3,'up');ev(5,'tick');ev(7,'up');ev(9,'tick');ev(11,'whoosh');ev(13,'ping');ev(15.4,'ok');

// ============================================================ 7. 落とし穴：登録なしでは発信できない
scene(14,'落とし穴：登録なしでは、発信できない',TAG,(u,d,t)=>{K.bg('grid',t);
  const a=seg(u,.2,.8);
  K.tcu(130,VY,{s:.9,label:'端末',sub:'クルマの通信機',a});
  K.node(660,VY,170,70,'P-CSCF',{icon:'router',col:VS.vl,sub:'玄関',a});
  K.node(980,VY,170,70,'S-CSCF',{icon:'operator',col:VS.vl,sub:'交換手',a});
  K.link([[745,VY],[895,VY]],VS.vl,{dim:1,a});
  const reg=seg(u,7.4,8.2);
  K.shield(420,VY,{s:.9,mark:reg>=1?'check':'lock',col:reg>=1?GREEN:RED,label:'IMS登録',sub:reg>=1?'済み':'まだ',a});
  // 登録なしで発信：止まる
  const p1=seg(u,1.4,3.4);if(p1>0&&p1<1){const q=along([[160,VY],[380,VY]],ease(p1));circ(q[0],q[1],9,GOLD2,{glow:GOLD2,blur:22});circ(q[0],q[1],4,'#fff');pill('発信',q[0],q[1]-34,GOLD,{size:18,a:Math.min(1,p1*6)})}
  if(u>=3.4&&u<5.4)circ(380,VY,9,GOLD2,{glow:GOLD2,blur:22,a:1-seg(u,5,5.4)});
  K.cross(470,VY-68,34,RED,seg(u,3.4,3.9)*(1-seg(u,6.4,6.8)));
  pill('登録なしでは、発信できない',420,VY+120,RED,{size:19,a:seg(u,3.8,4.4)*(1-seg(u,6.4,6.8))});
  // 登録
  const p2=seg(u,5.4,7.2);if(p2>0&&p2<1){const q=along([[160,VY-40],[580,VY-40]],ease(p2));circ(q[0],q[1],9,GOLD2,{glow:GOLD2,blur:22});circ(q[0],q[1],4,'#fff');pill('REGISTER',q[0],q[1]-34,GOLD,{size:18,a:Math.min(1,p2*6)})}
  if(reg>0)K.burst(420,VY,reg,GREEN,{r:56});
  // 登録のあと：通る
  const p3=seg(u,8.6,10.6);if(p3>0&&p3<1){const q=along([[160,VY],[580,VY]],ease(p3));circ(q[0],q[1],9,GOLD2,{glow:GOLD2,blur:22});circ(q[0],q[1],4,'#fff');pill('発信',q[0],q[1]-34,GOLD,{size:18,a:Math.min(1,p3*6)})}
  if(u>=10.6)K.link([[160,VY],[575,VY]],GREEN,{arrow:1,a:seg(u,10.6,11)});
  pill('緊急時だけは、例外',640,600,VS.hot,{size:21,a:seg(u,11.4,12.2),glow:VS.hot});
  },'tense');
cap(.5,6.2,'電源を入れたら、まずIMSに登録。登録がないと発信できません。');
cap(6.6,10.6,'登録できて、はじめて通話の道が開きます。');
cap(11,13.6,'緊急通報だけは、例外です。');ev(3.5,'no');ev(5.6,'up');ev(7.6,'ok');ev(9,'tick');ev(11.5,'ping');

// ============================================================ 8. SRVCC
scene(14,'SRVCC：通話を切らずに、CSへ',TAG,(u,d,t)=>{K.bg('night',t);
  const a=seg(u,.2,.8);
  const LX=250,LY=230,GX=560,GY=570;
  // LTE の圏内
  circ(LX,LY+70,215,VS.vl,{stroke:1,lw:2.5,a:a*.7,glow:VS.vl,blur:10});
  txt('LTE の圏内',LX,LY-170,20,VS.vl,{w:800,a});
  const tx=140+ease(seg(u,3.4,6.4))*420,ty=VY;
  const out=seg(u,5.6,6.4);
  // 通話中の道（LTE）
  const rv=1-seg(u,6.8,7.6),rc=seg(u,6.8,7.6);
  K.link([[LX+60,LY],[770,LY]],VS.vl,{a:a*rv});K.link([[950,LY],[1120,360]],VS.vl,{a:a*rv});
  K.link([[LX+60,LY],[770,LY]],CS=VS.cs,{a:0});
  line(tx,ty-34,LX,LY+44,VS.vl,3.5,{a:a*rv,glow:VS.vl});
  line(tx,ty+34,GX,GY-46,VS.cs,3.5,{a:a*rc,glow:VS.cs});
  K.link([[GX+60,GY],[790,GY]],VS.cs,{a:a*rc});K.link([[930,GY],[1120,440]],VS.cs,{a:a*rc});
  K.cell(LX,LY,{s:.9,label:'基地局',sub:'LTE',a});
  K.node(860,LY,180,70,'IMS',{icon:'cloud',col:VS.vl,sub:'SIPで運ぶ',a});
  K.cell(GX,GY,{s:.9,label:'基地局',sub:'3G/2G',a:a*.9});
  K.server(860,GY,{s:.8,label:'MSC',sub:'CS',a:a*.9,t});
  K.phone(1160,VY,{s:.9,label:'相手',sub:'電話',a,bars:4});
  // 声の粒（切れない）
  const vp=[[tx,ty],[LX,LY],[860,LY],[1160,VY]],vq=[[tx,ty],[GX,GY],[860,GY],[1160,VY]];
  K.flowDots(vp,t,GOLD2,{n:8,speed:.2,r:5,a:a*seg(u,1,1.6)*rv});
  K.flowDots(vq,t,GOLD2,{n:8,speed:.2,r:5,a:a*rc});
  K.tcu(tx,ty,{s:.8,a});
  pill('通話中',tx,ty-78,GOLD,{size:18,a:seg(u,1.2,1.8)});
  if(out>0){pill('圏外',tx+10,ty+78,RED,{size:18,a:out*(1-seg(u,7.6,8.2))})}
  if(rc>0){K.burst(tx,ty,seg(u,6.8,7.6),VS.sr,{r:60});pill('SRVCC：通話は切れない',640,VY+10,VS.sr,{size:22,a:seg(u,7.2,8),glow:VS.sr});}
  pill('TS 23.216',1130,690,DIM,{size:17,a:seg(u,9.8,10.4)});
  pill('CSFB＝発着信の瞬間　SRVCC＝通話の途中',560,690,VS.fb,{size:19,a:seg(u,10.6,11.4)});
  },'cool');
cap(.5,5.5,'VoLTEで通話中のクルマが、LTEの圏外へ出ていきます。');
cap(5.8,10.5,'通話を切らずに、CSへハンドオーバー。これがSRVCC。');
cap(10.7,13.8,'移行期の安全網です。');ev(1.5,'tick');ev(5.8,'buzz');ev(7,'ok');ev(7.4,'whoosh');ev(10.8,'ding');

// ============================================================ 9. VoNR
scene(13,'VoNR：5Gの上の、IMS音声',TAG,(u,d,t)=>{K.bg('grid',t);
  const a=seg(u,.2,.8);
  txt('VoNR：5G NR上のIMS音声',640,150,30,VS.nr,{w:900,a:seg(u,.4,1.2),glow:VS.nr,blur:14});
  vs_ends(a);
  vs_road('vl',(1-seg(u,.2,1.4))*a,1,t,0);
  vs_road('nr',seg(u,1.2,2),seg(u,1.6,4.6),t,seg(u,5,5.6));
  packet([[162,VY],[1105,VY]],seg(u,5.6,9),'もしもし',GOLD2);
  pill('NG.114',1000,560,DIM,{size:19,a:seg(u,7,7.6)});
  pill('次の主役',640,600,VS.nr,{size:24,a:seg(u,9.6,10.4),glow:VS.nr});
  },'cool');
cap(.5,5.6,'5Gでは、声は5G NR上のIMS音声。これがVoNR。');
cap(5.9,10.4,'プロファイルは、NG.114。次の主役です。');
cap(10.7,12.8,'道は、また変わりました。');ev(2,'whoosh');ev(5.2,'ok');ev(9.8,'ding');

// ============================================================ 10. 5つの道を並べる
scene(13,'5つの道を、ならべる',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.15});
  const rows=[
    ['CS音声',VS.cs,['端末','2G/3G 基地局','MSC','相手'],'停波とともに消滅へ'],
    ['CSFB',VS.fb,['LTE 在圏','発着信で落ちる','CS で通話'],'VoLTE普及までの橋'],
    ['VoLTE',VS.vl,['端末','LTE','IMS（SIP）','相手'],'現在の主役'],
    ['SRVCC',VS.sr,['VoLTE 通話中','LTE 圏外','CS へ引きつぐ'],'移行期の安全網'],
    ['VoNR',VS.nr,['端末','5G NR','IMS','相手'],'次の主役']];
  rows.forEach((r,i)=>{const y=150+i*100,s0=.5+i*1.5,a=seg(u,s0,s0+.6);
    rr(40,y-38,1200,76,14,{fill:'rgba(8,16,30,.6)',stroke:r[1],lw:2,a:a*.8});
    txt(r[0],120,y,24,r[1],{w:900,a});
    // 札を並べる
    const ws=r[2].map(s=>tw(s,18,700)+24),gap=40,x0=240;let px=x0;const cx=[];
    r[2].forEach((s,j)=>{const w=vs_chip(s,px+ws[j]/2,y,r[1],a*seg(u,s0+.2+j*.2,s0+.5+j*.2));cx.push(px+ws[j]/2);
      if(j<r[2].length-1){const aa=a*seg(u,s0+.4+j*.2,s0+.7+j*.2);arrow(px+ws[j]+6,y,px+ws[j]+gap-6,y,r[1],{a:aa})}px+=ws[j]+gap});
    const dp=seg(u,s0+.8,s0+2.4);if(dp>0&&dp<1){const q=along([[x0+12,y+27],[px-gap-12,y+27]],dp);circ(q[0],q[1],6,GOLD2,{glow:GOLD2,blur:14})}
    txt(r[3],1220,y,19,INK,{al:'right',w:700,a:a*seg(u,s0+.9,s0+1.4)})});
  },'cool');
cap(.5,6,'ここまでの5つの道を、ならべてみます。');
cap(6.4,12.8,'上から、消える方式、橋、主役、安全網、次の主役。');ev(.6,'tick');ev(2.1,'tick');ev(3.6,'tick');ev(5.1,'tick');ev(6.6,'tick');

// ============================================================ 11. 緊急通報
scene(16,'緊急通報：IMSでは、特別扱い',TAG,(u,d,t)=>{K.bg('night',t);
  const a=seg(u,.2,.8),Y=380;
  pill('日本：110・119',360,150,VS.hot,{size:20,a:seg(u,.5,1.1)});pill('欧州：112',600,150,VS.hot,{size:20,a:seg(u,.8,1.4)});pill('要件は、市場ごとに定められる',930,150,GOLD,{size:19,a:seg(u,1.2,1.8)});
  const P=[[170,Y],[1010,Y]];
  K.link([[170,Y],[470,Y]],VS.hot,{k:seg(u,1.6,3),a});K.link([[650,Y],[1010,Y]],VS.hot,{k:seg(u,2.4,3.6),a});
  K.flowDots(P,t,GOLD2,{n:8,a:seg(u,3.6,4.2),r:5});
  K.tcu(120,Y,{s:.9,label:'端末',sub:'クルマの通信機',a});K.office(1090,Y,{s:.9,label:'PSAP',sub:'公共安全応答機関',a});
  K.node(560,Y,230,80,'緊急セッション',{icon:'shield',col:VS.hot,sub:'IMS・TS 23.167',led:RED,a:seg(u,.4,1)});
  if(u>6){K.spot(560,Y,130,.65*seg(u,6,6.8)*(1-seg(u,9.2,9.8)));K.node(560,Y,230,80,'緊急セッション',{icon:'shield',col:VS.hot,sub:'IMS・TS 23.167',led:RED})}
  // 到達性の 4 条件
  const cn=['電波','端末','網','PSAP'];
  txt('実際に届くかは、この4つの条件にも左右される',640,490,20,GOLD,{w:700,a:seg(u,9.8,10.4)});
  cn.forEach((s,i)=>{const px=340+i*200,aa=seg(u,10.2+i*.5,10.7+i*.5);vs_chip(s,px,560,GOLD,aa,20);if(aa>0&&aa<1.01)K.badge('✓',px+(tw(s,20,700)+24)/2+6,545,GREEN,{r:12,a:aa*seg(u,11+i*.5,11.4+i*.5)})});
  },'tense');
cap(.5,5.8,'緊急通報は日本の110・119、欧州の112など。要件は市場ごと。');
cap(6,9.6,'IMSでは、緊急セッションで特別扱い。');
cap(9.9,15.4,'届くかは、電波・端末・網・PSAPの条件にも左右されます。');ev(.6,'tick');ev(2,'up');ev(6.2,'big');ev(10.4,'tick');ev(11,'tick');ev(11.5,'tick');ev(12,'tick');

// ============================================================ 12. eCall
scene(15,'eCall：事故のとき、車が自動で発信',TAG,(u,d,t)=>{K.bg('night',t);
  const a=seg(u,.2,.8),Y=330;
  K.tcu(220,Y,{s:1.2,label:'車の通信機',a});
  const bk=seg(u,1.4,2.2);if(bk>0){K.burst(220,Y-90,bk,RED,{r:70,n:14});K.warn(220,Y-110,{s:.8,a:bk})}
  const ep=seg(u,3.4,8);
  K.office(1060,Y,{s:1.2,label:'PSAP',sub:'公共安全応答機関',a});
  K.link([[310,Y],[960,Y]],VS.hot,{k:seg(u,3,4.4),a});
  pill('112へ自動で発信',640,Y-70,VS.hot,{size:20,a:seg(u,3.2,3.8)});
  packet([[310,Y],[960,Y]],seg(u,4.6,8),'事故の情報',GOLD2);
  if(ep>=1)K.burst(1060,Y,seg(u,8,8.8),GREEN,{r:70});
  // CS eCall → NG-eCall
  const ty=555;
  txt('音声が、CSの時代からIMSの時代へ',640,ty-62,21,GOLD,{w:700,a:seg(u,9,9.6)});
  const w1=vs_chip('CS eCall',420,ty,VS.cs,seg(u,9.2,9.8),22),w2=vs_chip('NG-eCall',860,ty,VS.vl,seg(u,10,10.6),22);
  arrow(420+w1/2+10,ty,860-w2/2-10,ty,GOLD,{a:seg(u,9.8,10.4),lw:4});
  pill('くわしくは、14章 eCall／PSAP 深掘りで',640,640,DIM,{size:19,a:seg(u,12,12.8)});
  },'tense');
cap(.5,6.2,'事故のとき、車が自動で112へ発信。事故の情報をPSAPへ届けます。');
cap(6.5,11.2,'音声がCSからIMSへ移り、eCallもNG-eCallへ。');
cap(11.5,14.8,'ここでは、概要だけです。');ev(1.5,'thud');ev(3.4,'alarm');ev(4.6,'up');ev(8,'ok');ev(10,'tick');

// ============================================================ 13. まとめ
scene(10,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});K.recap(u,['声は、回線交換から、IMSの上のデータへ','CSFBは発着信の瞬間、SRVCCは通話の途中','VoLTEは登録してから発信。次の主役はVoNR','緊急通報とeCallは、特別な扱い'],{col:VS.hot,t0:.6,step:1.3})},'bright');
cap(.5,5.2,'声は、回線交換からIMSの上のデータへ。');
cap(5.6,9.8,'主役は、VoLTEからVoNRへ。');ev(.8,'tick');ev(2.1,'tick');ev(3.4,'tick');ev(4.7,'ok');

// ============================================================ 14. しめ
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'同じ通話が、道を替えて続く。','音声の移行：CSからVoLTE、VoNRへ'),'bright');
cap(.8,7,'声の運び方が変わっても、「もしもし」は続きます。');ev(2,'big');
