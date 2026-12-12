// 停電のとき、だれが負荷を受け持つか — 無停電電源・蓄電・非常用発電（サーバーの講義 第13章）
// 筋：1 回の停電を最後まで追う。商用 → 蓄電池（UPS）→ 発電機 → 商用へ戻る。時間の帯と電圧の波形を、同じ時間の軸にそろえる。
// 時間の数字は本文に無いので出さない。時間の長さはすべて「イメージ」（長短の関係だけを保つ）。
const TAG=['UPS · GENSET',BLUE];
const UG_C={util:GOLD,bat:GREEN,gen:'#F2A65A',off:RED};
// ---- 前提（イメージの単位。画面に数字は出さない。長短の関係だけが意味を持つ）----
const UG={out:10,back:72,ret:80,end:100,cap:62,start:14,vTau:4.5,fTau:6.5,band:.05};
UG.vIn=UG.start+UG.vTau*Math.log(1/UG.band);          // 電圧が許容の範囲に入る
UG.fIn=UG.start+UG.fTau*Math.log(1/UG.band);          // 周波数が許容の範囲に入る
UG.up=Math.max(UG.vIn,UG.fIn);                        // 両方そろう（発電機が確立）
UG.sw=Math.ceil(UG.up)+4;                             // 切替器が発電機側へ切り替える（確かめたあと）
const UG_X0=210,UG_X1=1230;                          // 時間の軸（帯・波形・曲線で共通）。K.gantt の labW=170 に合わせる
const ug_X=tv=>UG_X0+tv/UG.end*(UG_X1-UG_X0);
const ug_gv=t=>t<UG.start?0:1-Math.exp(-(t-UG.start)/UG.vTau);
const ug_gf=t=>t<UG.start?0:1-Math.exp(-(t-UG.start)/UG.fTau);
const ug_lv=t=>{const d=1-(Math.min(t,UG.sw)-UG.out)/(UG.cap-UG.out),a=t<UG.out?1:d;return clamp(t<UG.sw?a:d+(t-UG.sw)*.0087)};
const ug_who=(tn,fail)=>tn<UG.out?'util':(fail?(tn<UG.cap?'bat':'none'):(tn<UG.sw?'bat':(tn<UG.ret?'gen':'util')));
const ug_map=(u,pts)=>{if(u<=pts[0][0])return pts[0][1];for(let i=1;i<pts.length;i++)if(u<=pts[i][0])return pts[i-1][1]+(pts[i][1]-pts[i-1][1])*seg(u,pts[i-1][0],pts[i][0]);return pts[pts.length-1][1]};

// ---- 小さな部品 ----
function ug_note(s,a){txt(s,1240,702,14,DIM,{al:'right',a})}
function ug_row(items,cx,y,cols,as,size){size=size||17;const ws=items.map(s=>tw(s,size,700)+26),gap=16,tot=ws.reduce((p,q)=>p+q,0)+gap*(items.length-1);let px=cx-tot/2;
  items.forEach((s,i)=>{pill(s,px+ws[i]/2,y,Array.isArray(cols)?cols[i]:cols,{size,a:as[i]});px+=ws[i]+gap})}
function ug_wire(pts,f,t,col,al,rev){col=col||GOLD;al=al??1;path(pts,1,'rgba(147,160,181,.5)',3,{a:al});if(f>0){path(pts,f,col,3.6,{glow:col,a:al});if(f>.98)K.flowDots(pts,t,col,{n:4,speed:.2,r:3.2,a:al,rev:!!rev})}}
function ug_sym(kind,px,py,o){o=o||{};return K.oneLine(px-60,py,120,[Object.assign({kind},o.it||{})],{k:o.k??1,t:o.t,a:o.a??1})}
function ug_ac(cx,cy,c){x.save();x.strokeStyle=c;x.lineWidth=1.8;x.beginPath();for(let i=0;i<=16;i++){const q=i/16,px=cx-6+q*12,py=cy-Math.sin(q*6.2832)*3;i?x.lineTo(px,py):x.moveTo(px,py)}x.stroke();x.restore()}
function ug_dc(cx,cy,c){line(cx-6,cy-2.5,cx+6,cy-2.5,c,1.8);line(cx-6,cy+2.5,cx+6,cy+2.5,c,1.8)}
// 整流器（交流→直流）・インバータ（直流→交流）の記号。中心で置く
function ug_conv(px,py,kind,lit,a,label,sub){const c=mix(DIM,GREEN,lit);rr(px-38,py-28,76,56,6,{fill:'rgba(8,16,30,.92)',stroke:c,lw:2.6,a,glow:lit>.5?GREEN:null,blur:10});
  line(px-35,py+25,px+35,py-25,c,1.8,{a});x.save();x.globalAlpha*=a;
  if(kind==='rect'){ug_ac(px-16,py-12,c);ug_dc(px+16,py+12,c)}else{ug_dc(px-16,py-12,c);ug_ac(px+16,py+12,c)}x.restore();
  if(label)K.fit(label,px,py+46,150,17,lit>.3?INK:DIM,{w:700,a});if(sub)K.fit(sub,px,py+66,150,14,DIM,{a})}
function ug_box(px,py,label,lit,a,col){col=col||TEAL;const c=mix(DIM,col,lit);rr(px-42,py-28,84,56,6,{fill:'rgba(8,16,30,.92)',stroke:c,lw:2.6,a,glow:lit>.5?col:null,blur:10});K.fit(label,px,py,74,16,lit>.3?INK:DIM,{w:700,a})}
// 受け持ちの帯（K.gantt）。fail=true は「発電機が起動しない」場合
function ug_rows(fail){const G=UG_C;return[
 {name:'商用の電力',segs:[[0,UG.out,G.util,'正常'],[UG.out,UG.back,G.off,'停電'],[UG.back,UG.end,G.util,'復電']]},
 {name:'蓄電池',segs:fail?[[0,UG.out,DIM,'待機'],[UG.out,UG.cap,G.bat,'放電'],[UG.cap,UG.end,G.off,'空']]:[[0,UG.out,DIM,'待機'],[UG.out,UG.sw,G.bat,'放電'],[UG.sw,UG.end,DIM,'充電']]},
 {name:'非常用発電機',segs:fail?[[UG.out,UG.back,G.off,'起動できない']]:[[UG.out,UG.up,DIM,'起動'],[UG.up,UG.sw,G.gen,''],[UG.sw,UG.ret,G.gen,'負荷を受け持つ']]},
 {name:'負荷を受け持つ',segs:fail?[[0,UG.out,G.util,'商用'],[UG.out,UG.cap,G.bat,'蓄電池'],[UG.cap,UG.back,G.off,'止まる']]:[[0,UG.out,G.util,'商用'],[UG.out,UG.sw,G.bat,'蓄電池'],[UG.sw,UG.ret,G.gen,'発電機'],[UG.ret,UG.end,G.util,'商用']]}]}
function ug_gantt(tn,fail,py,h){return K.gantt(40,py,1200,h,ug_rows(fail),tn/UG.end,{tr:[0,UG.end],labW:170,ticks:fail?[[UG.out,'停電'],[UG.cap,'蓄電池が尽きる'],[UG.back,'復電']]:[[UG.out,'停電'],[UG.sw,'発電機へ切替'],[UG.back,'復電'],[UG.ret,'商用へ戻す']]})}
// 時間の軸にそろえた電圧の波形。いまの線（tn）までが見え、先はうすい影
function ug_wave(py,h,tn,t,name,o){o=o||{};const px=UG_X0,w=UG_X1-UG_X0,xn=px+tn/UG.end*w;
  const cfg=Object.assign({cycles:30},o);K.wave(px,py,w,h,t,Object.assign({},cfg,{a:.2}));
  x.save();x.beginPath();x.rect(px-4,py-4,xn-px+4,h+8);x.clip();K.wave(px,py,w,h,t,cfg);x.restore();
  K.fit(name,px-12,py+h/2,160,16,INK,{al:'right',w:700,min:14})}
// 単線結線図：商用 → 切替器 → UPS → サーバー。枝に発電機と蓄電池
function ug_ol(tn,px,py,w,t,fail,dy){dy=dy||90;const who=ug_who(tn,fail),outage=tn>=UG.out&&tn<UG.back;
  const live=who==='util'?[1,1,1]:who==='bat'?[0,0,1]:who==='gen'?[0,1,1]:[0,0,0];
  const genOn=!fail&&tn>=UG.out+1.5&&tn<UG.ret+3,genLive=who==='gen'?1:0;
  const gl=fail?'起動せず':(who==='gen'?'運転':(genOn?(tn<UG.up?'起動中':'確立'):'停止'));
  const charging=!fail&&tn>=UG.sw&&ug_lv(tn)<.995,bl=who==='bat'?1:(charging?.6:0);
  const bt=who==='bat'?'放電':(charging?'充電':'待機');
  return K.oneLine(px,py,w,[{kind:'grid',label:'商用',v:'交流',off:outage},{kind:'ats',label:'切替器'},{kind:'ups',label:'UPS',v:'交流'},{kind:'rack',label:'サーバー'}],
   {live,t,branch:[{at:1,items:[{kind:'gen',label:'発電機'}],label:gl,live:genLive,dy},{at:2,items:[{kind:'batt',label:'蓄電池'}],label:bt,live:bl,rev:charging&&who!=='bat',dy}]})}

// ============================================================ 1. 題
scene(7,'',TAG,(u,d,t)=>{K.bg('room',t,{dim:.35});
  const k=seg(u,1.4,4.8),go=u>3.2;
  K.oneLine(190,520,900,[{kind:'grid',label:'商用',off:go&&u<5.6},{kind:'ats'},{kind:'ups'},{kind:'rack'}],{live:go&&u<5.6?[0,0,1]:[k,k,k],t,branch:[{at:1,items:[{kind:'gen'}],live:go&&u>4.2?.001:0,dy:85},{at:2,items:[{kind:'batt'}],live:go&&u<5.6?1:0,dy:85}]});
  title('無停電電源・蓄電・非常用発電','停電の瞬間から、復電まで',seg(u,.4,1.4),{y:250,size:60,k:'計算サーバー',kc:BLUE})},'cool');
cap(.6,6.4,'停電したとき、だれが電気を受け持つのか。時間の流れを追います。');ev(.5,'ping');ev(3.4,'buzz');ev(4,'ok');

// ============================================================ 2. つかみ
scene(10,'もし、送電が止まったら',TAG,(u,d,t)=>{K.bg('grid',t);
  K.qa(u,['もし、いま送電が止まったら、','サーバーは止まるのか？'],{col:BLUE,sub:'止まらないための、三つの受け持ち'});
  const its=['蓄電池が、つなぐ','発電機が、引き受ける','安定を確かめて、商用へ戻る'];
  ug_row(its,640,590,[UG_C.bat,UG_C.gen,UG_C.util],its.map((_,i)=>seg(u,5.4+i*1.1,6+i*1.1)),19)},'cool');
cap(.5,5,'もし、送電が止まったら。サーバーは止まるでしょうか。');
cap(5.4,9.6,'蓄電池がつなぎ、発電機が引き受け、商用へ戻ります。');ev(1.5,'tick');ev(5.6,'tick');ev(6.7,'tick');ev(7.8,'tick');

// ============================================================ 3. 守る相手：瞬低と停電
scene(13,'UPS が守る相手',TAG,(u,d,t)=>{K.bg('grid',t);
  const cols=[{cx:340,name:'瞬時電圧低下（瞬低）',c:GOLD,s:{sag:[.38,.62],sagTo:1-.55*ease(seg(u,2.4,3.4))}},{cx:940,name:'停電',c:RED,s:{cut:[.36,.36+.28*seg(u,5.4,6.4)]}}];
  cols.forEach((C,i)=>{const a=seg(u,.4+i*.3,1.1+i*.3),W=500,px=C.cx-W/2;
    pill(C.name,C.cx,92,C.c,{size:21,a});
    txt('UPS に来る電圧',px,114,17,INK,{al:'left',w:700,a});K.wave(px,128,W,120,t,Object.assign({cycles:5,col:C.c,a},C.s));
    K.link([[C.cx,252],[C.cx,296]],GREEN,{arrow:1,k:seg(u,1.6,2.2),a});
    K.upsBox(C.cx,332,{s:.62,level:1,a,label:'UPS'});
    K.link([[C.cx,372],[C.cx,408]],GREEN,{arrow:1,k:seg(u,1.8,2.4),a});
    txt('サーバーに届く電圧',px,400,17,INK,{al:'left',w:700,a:a*seg(u,1.8,2.6)});txt('途切れない',px+W,400,17,GREEN,{al:'right',w:700,a:a*seg(u,1.8,2.6)});K.wave(px,414,W,120,t,{cycles:5,a:a*seg(u,1.8,2.6)})});
  line(640,110,640,540,DIM,2,{dash:[8,8],a:seg(u,.5,1)});
  pill('電圧や周波数の変動も、整えて渡す',640,600,BLUE,{size:19,a:seg(u,8.6,9.4)});
  pill('2 回線受電でも、切替で短い瞬低や停電が出ることがある',640,650,GOLD,{size:17,a:seg(u,10.4,11.2)});
  ug_note('波形はイメージ',seg(u,1,1.6))},'cool');
cap(.4,4.8,'守る相手は、停電だけではありません。');
cap(5,8.8,'短く電圧が下がる「瞬低」も、止まる原因です。');
cap(9,12.8,'入力の乱れを整えて、機器へ渡します。');ev(1.8,'tick');ev(2.6,'dn');ev(5.6,'buzz');ev(9,'ok');

// ============================================================ 4. UPS の中：常時インバータ給電
scene(17,'UPS の中：ふだんの道と、停電の道',TAG,(u,d,t)=>{K.bg('grid',t);
  const Y=250,out=u>=8.2,tOut=8.2;
  const kk=seg(u,.6,2.6),n1=out?0:1;
  txt('常時インバータ給電方式',640,70,26,GOLD2,{w:800,a:seg(u,.3,.9)});
  txt('（国際規格の分類では VFI）',640,104,17,DIM,{a:seg(u,.6,1.2)});
  // 部品
  ug_sym('grid',140,Y,{it:{label:'商用',off:out},t,a:seg(u,.3,.9)});
  ug_conv(350,Y,'rect',out?.15:clamp(kk*3-.6),seg(u,.6,1.2),'整流器','交流 → 直流');
  ug_conv(730,Y,'inv',clamp(kk*3-1.6),seg(u,.8,1.4),'インバータ','直流 → 交流');
  K.rack(940,Y,{s:.85,on:1,t,a:seg(u,1,1.6),label:'サーバー'});
  // 直流の母線と蓄電池
  const lv=out?1-.6*seg(u,tOut,15):1;
  K.battRack(540,Y+190,{s:.85,level:lv,a:seg(u,1.2,1.8),label:'蓄電池',sub:out?'放電':'充電しながら待機'});
  // 配線
  ug_wire([[166,Y],[310,Y]],out?0:seg(u,1.2,2),t,GOLD,seg(u,1,1.4));
  ug_wire([[390,Y],[540,Y]],out?0:seg(u,1.6,2.4),t,TEAL,seg(u,1,1.4));
  ug_wire([[540,Y],[690,Y]],seg(u,2,2.8),t,TEAL,seg(u,1,1.4));
  ug_wire([[770,Y],[900,Y]],seg(u,2.4,3.2),t,GOLD,seg(u,1,1.4));
  circ(540,Y,5,TEAL,{a:seg(u,1.6,2.2)});
  ug_wire(out?[[540,Y+138],[540,Y]]:[[540,Y],[540,Y+138]],seg(u,out?tOut:2.8,out?tOut+.8:3.6),t,TEAL,seg(u,1.2,1.8));
  if(out){K.cross(140,Y,40,RED,seg(u,tOut,tOut+.4));K.burst(140,Y,seg(u,tOut,tOut+.7),RED,{r:50})}
  pill(out?'停電のときの道':'ふだんの道',640,172,out?GREEN:GOLD,{size:19,a:seg(u,1.2,1.8)});
  txt('いつも整流器とインバータを通る',900,395,19,INK,{a:seg(u,4,4.8)*(out?0:1)});
  txt('蓄電池が、直流のところから支える',900,395,19,INK,{a:seg(u,tOut+.8,tOut+1.6)});
  // 波形
  txt('商用の電圧',60,486,17,INK,{al:'left',w:700,a:seg(u,1.4,2)});txt(out?'停電':'正常',480,486,17,out?RED:GREEN,{al:'right',w:700,a:seg(u,1.4,2)});K.wave(60,500,420,150,t,{cycles:4,col:out?RED:GREEN,cut:out?[.3,.8]:null,a:seg(u,1.4,2)});
  txt('サーバーへの電圧',800,486,17,INK,{al:'left',w:700,a:seg(u,1.4,2)});txt('途切れない',1220,486,17,GREEN,{al:'right',w:700,a:seg(u,1.4,2)});K.wave(800,500,420,150,t,{cycles:4,a:seg(u,1.4,2)});
  pill('出力の電圧と周波数は、入力から独立',1010,430,GREEN,{size:17,a:seg(u,12.4,13.2)});
  ug_note('簡略図（蓄電池のつなぎ方など、作りは機種で違う）。波形はイメージ',seg(u,1,1.6))},'cool');
cap(.4,4.6,'商用の電気を、整流器で直流にします。');
cap(4.8,7.9,'インバータで交流に戻し、負荷へ。');
cap(8.2,12.4,'停電。蓄電池が、直流のところから支えます。');
cap(12.6,16.2,'負荷には、途切れさせずに給電を続けます。');ev(1.6,'tick');ev(2.6,'tick');ev(8.2,'buzz');ev(9,'ok');

// ============================================================ 5. 三つの方式
scene(16,'UPS の三つの方式',TAG,(u,d,t)=>{K.bg('grid',t);
  const YR=[165,345,525],NM=[['常時インバータ給電','VFI',GREEN],['ラインインタラクティブ','VI',GOLD],['常時商用給電','VFD',BLUE]],NT=['出力は、入力から独立','電圧は調整、周波数は調整しない','出力は、入力に依存'];
  const out=u>=8.4,ko=ease(seg(u,8.4,9.4)),kb=seg(u,8.8,9.8);
  YR.forEach((y,i)=>{const a=seg(u,.4+i*.9,1+i*.9);
    K.fit(NM[i][0],40,y-14,250,19,INK,{al:'left',w:800,a});pill(NM[i][1],70,y+22,NM[i][2],{size:16,a});
    K.fit(NT[i],1250,y,300,16,DIM,{al:'right',a:a*seg(u,3.6+i*.6,4.4+i*.6)});
    ug_sym('grid',340,y,{it:{off:out},t,a});
    K.rack(840,y,{s:.5,on:1,t,a})});
  // 1 段目：整流器 → インバータ（いつも）。蓄電池は直流の母線に
  { const y=YR[0],a=seg(u,.6,1.2);
    ug_conv(490,y,'rect',out?.15:1,a);ug_conv(660,y,'inv',1,a);ug_sym('batt',575,y+62,{t,a,it:{}});
    ug_wire([[366,y],[452,y]],out?0:1,t,GOLD,a);ug_wire([[528,y],[622,y]],out?0:1,t,TEAL,a);ug_wire([[698,y],[812,y]],1,t,GOLD,a);
    ug_wire([[575,y],[575,y+40]],out?1:1,t,TEAL,a,!out);}
  // 2・3 段目：商用 →（調整／フィルタ）→ 切替 → 負荷。切替の下に、蓄電池とインバータ
  [1,2].forEach(i=>{const y=YR[i],a=seg(u,1.5+(i-1)*.9,2.1+(i-1)*.9),mid=i===1?'電圧調整':'フィルタ';
    ug_box(500,y,mid,out?.2:1,a,i===1?GOLD:BLUE);ug_sym('ats',700,y,{it:{sel:ko},t,a});ug_conv(620,y+66,'inv',kb,a);ug_sym('batt',500,y+66,{t,a,it:{}});
    ug_wire([[366,y],[458,y]],out?0:1,t,GOLD,a);ug_wire([[542,y],[679,y]],out?0:1,t,GOLD,a);ug_wire([[721,y],[812,y]],1,t,GOLD,a);
    ug_wire([[522,y+66],[582,y+66]],kb,t,TEAL,a);ug_wire([[658,y+66],[700,y+66],[700,y+20]],kb,t,GOLD,a)});
  pill('異常のとき、切り替えて蓄電池の電力へ',1010,435,GOLD,{size:17,a:seg(u,10,10.8)});
  pill('大きな容量では、常時インバータ給電が主流と説明される（傾向）',640,665,GREEN,{size:17,a:seg(u,12.6,13.4)});
  ug_note('簡略図：下の二つは、蓄電池とインバータを切替器の下にまとめて描いた（作りは機種で違う）',seg(u,1,1.6))},'cool');
cap(.4,4.8,'UPS には、電力の通し方で三つの方式があります。');
cap(5,9,'上は常に変換を通し、下の二つは商用を通します。');
cap(9.2,12.8,'異常のとき、二つは、切り替えて蓄電池へ。');
cap(13,15.8,'大容量では、上が主流とされます。');ev(1,'tick');ev(1.9,'tick');ev(2.8,'tick');ev(8.6,'buzz');

// ============================================================ 6. 停電① 停電の瞬間：蓄電池が受け持つ
scene(15,'停電の 1 回：① 蓄電池がつなぐ',TAG,(u,d,t)=>{K.bg('grid',t);
  const tn=ug_map(u,[[.6,0],[4.2,9.5],[5,9.5],[13.6,24],[15,24]]),who=ug_who(tn,false),xn=ug_X(tn);
  ug_gantt(tn,false,56,250);
  ug_wave(314,70,tn,t,'商用の電圧',{col:GOLD,cut:[UG.out/UG.end,UG.back/UG.end]});
  ug_wave(388,70,tn,t,'サーバーに届く電圧',{});
  line(xn,306,xn,458,GOLD2,2,{a:.7,glow:GOLD});
  ug_ol(tn,40,565,700,t,false);
  const lv=ug_lv(tn);
  K.battRack(900,590,{s:1.05,level:lv,label:'蓄電池',sub:who==='bat'?'放電中・残りが減る':'待機'});
  K.genset(1110,590,{s:.95,on:tn>=UG.out+1.5?1:.35,t,label:'非常用発電機',sub:tn>=UG.out?'起動中':'待機'});
  const ks=seg(tn,UG.out,UG.out+1.2);if(ks>0&&ks<1)K.burst(ug_X(UG.out),95,ks,RED,{r:44});
  K.stamp('停電',127,470,RED,seg(tn,UG.out,UG.out+1.2),{size:26,fade:seg(u,8.8,9.6)});
  pill('蓄電池が、負荷を支える',900,490,UG_C.bat,{size:17,a:seg(tn,UG.out+1,UG.out+2.4)});
  ug_note('例：常時インバータ給電の UPS。時間の長さは、イメージ（数字は示さない）',seg(u,1,1.6))},'tense');
cap(.4,5,'ふだんは、商用の電気を UPS が整えて給電します。');
cap(5.2,9.6,'停電。蓄電池に替わり、電圧は途切れません。');
cap(9.8,14.8,'蓄電池の残りは減っていきます。長くは持ちません。');ev(5.2,'buzz');ev(5.8,'ok');ev(10,'tick');

// ============================================================ 7. 停電② 発電機の起動：電圧と周波数が整うまで
function ug_curve(f,Y,t0,t1,col){if(t1<=t0)return;x.save();x.strokeStyle=col;x.lineWidth=3.2;x.shadowColor=col;x.shadowBlur=8;x.lineJoin='round';x.beginPath();let first=1;for(let q=t0;;q+=.5){const tt=Math.min(q,t1);first?x.moveTo(ug_X(tt),Y(f(tt))):x.lineTo(ug_X(tt),Y(f(tt)));first=0;if(q>=t1)break}x.stroke();x.restore()}
scene(16,'停電の 1 回：② 発電機が起動して整う',TAG,(u,d,t)=>{K.bg('grid',t);
  const tn=24+16*seg(u,.8,13),xn=ug_X(tn);
  ug_gantt(tn,false,56,250);
  // 電圧・周波数の曲線（時間の軸にそろえる）
  const py=312,h=140,Y=v=>py+h-22-v/1.2*(h-34);
  rr(40,py,1200,h,8,{fill:'rgba(8,16,30,.55)'});
  rr(UG_X0,Y(1.05),UG_X1-UG_X0,Y(.95)-Y(1.05),0,{fill:'rgba(143,211,166,.14)'});
  [1.05,.95].forEach(v=>line(UG_X0,Y(v),UG_X1,Y(v),GREEN,1.4,{dash:[6,6],a:.7}));
  line(UG_X0,Y(0),UG_X1,Y(0),DIM,1.4,{a:.6});
  txt('負荷を受けられる範囲',UG_X1-8,Y(1.05)-14,15,GREEN,{al:'right',w:700});
  txt('電圧',190,py+46,17,GOLD,{al:'right',w:800});txt('周波数',190,py+76,17,BLUE,{al:'right',w:800});txt('（イメージ）',190,py+102,14,DIM,{al:'right'});
  ug_curve(ug_gv,Y,UG.out,Math.min(tn,UG.end),GOLD);ug_curve(ug_gf,Y,UG.out,Math.min(tn,UG.end),BLUE);
  const upk=seg(tn,UG.up,UG.up+.8);
  line(ug_X(UG.up),py+8,ug_X(UG.up),py+h-22,GREEN,2.4,{dash:[6,5],a:upk,glow:GREEN});
  pill('電圧も周波数も、範囲に入った',ug_X(UG.up)+10,Y(.42),GREEN,{size:16,a:upk});
  const early=seg(u,1.2,2)*(1-seg(u,6.5,7.2));
  pill('整う前は、切り替えない',ug_X(27),Y(.2),RED,{size:16,a:early});
  // 波形（途切れない）
  ug_wave(458,76,tn,t,'サーバーに届く電圧',{});
  line(xn,306,xn,534,GOLD2,2,{a:.7,glow:GOLD});
  // 下段：蓄電池、発電機、切替器
  K.genset(190,625,{s:.9,on:1,t,label:'非常用発電機',sub:tn<UG.up?'整えている':'確立'});
  K.battRack(530,625,{s:.9,level:ug_lv(tn),label:'蓄電池',sub:'蓄電池が支える'});
  const ok=tn>=UG.up;
  ug_sym('ats',900,615,{it:{sel:tn>=UG.sw?1:0,label:'切替器'},t});
  pill(ok?'確かめた → 切り替える':'確かめるまで、切り替えない',1050,625,ok?GREEN:GOLD,{size:16,a:1});
  const ks=seg(tn,UG.sw,UG.sw+1.6);if(ks>0&&ks<1)K.burst(900,615,ks,UG_C.gen,{r:50});
  ug_note('時間の長さは、イメージ（数字は示さない）',seg(u,1,1.6))},'tense');
cap(.4,4.6,'発電機は、起動しても、すぐには使えません。');
cap(4.8,9.6,'電圧と周波数が整うまで、時間がかかります。');
cap(9.8,15.6,'その間は蓄電池が支えます。整ってから、切り替えます。');ev(2,'tick');ev(9.4,'ok');ev(12.6,'whoosh');

// ============================================================ 8. 停電③ 切替・復電・商用へ戻す
scene(17,'停電の 1 回：③ 発電機が引き受け、商用へ戻る',TAG,(u,d,t)=>{K.bg('grid',t);
  const tn=ug_map(u,[[.5,36],[3.5,42],[7,68],[8.6,72.5],[11.8,81],[15.5,100],[17,100]]),who=ug_who(tn,false),xn=ug_X(tn);
  ug_gantt(tn,false,56,250);
  ug_wave(314,80,tn,t,'サーバーに届く電圧',{});
  line(xn,306,xn,394,GOLD2,2,{a:.7,glow:GOLD});
  const O=ug_ol(tn,40,505,700,t,false);
  K.battRack(900,590,{s:1.05,level:ug_lv(tn),label:'蓄電池',sub:tn>=UG.sw?'充電に戻る':'放電中'});
  K.genset(1110,590,{s:.95,on:(tn>=UG.out&&tn<UG.ret+3)?1:.35,t,label:'非常用発電機',sub:tn<UG.ret?'運転中':'停止'});
  const ks=seg(tn,UG.sw,UG.sw+2);if(ks>0&&ks<1)K.burst(O.pos(1)[0],O.pos(1)[1],ks,UG_C.gen,{r:54});
  const st=tn<UG.back?['発電機が、負荷を受け持つ',UG_C.gen]:(tn<UG.ret?['商用が戻った。安定を確かめている',UG_C.util]:['商用へ戻した。発電機は停止',GREEN]);
  pill(st[0],1000,455,st[1],{size:17,a:seg(tn,UG.sw+1,UG.sw+2)});
  const gp=seg(tn,UG.back,UG.back+1)*(1-seg(tn,UG.ret,UG.ret+1));
  if(gp>0){line(ug_X(UG.back),70,ug_X(UG.back),300,GOLD,2,{dash:[6,5],a:gp});line(ug_X(UG.ret),70,ug_X(UG.ret),300,GREEN,2,{dash:[6,5],a:gp})}
  ug_note('時間の長さは、イメージ（数字は示さない）',seg(u,1,1.6))},'cool');
cap(.4,4.4,'発電機が整ったら、切替器が、発電機側へ。');
cap(4.6,8.2,'蓄電池は放電をやめ、充電に戻ります。');
cap(8.4,12.4,'商用が戻っても、安定を確かめてから戻します。');
cap(12.6,16.6,'商用、蓄電池、発電機、そして商用へ。');ev(1.6,'whoosh');ev(2.2,'ok');ev(8.4,'ping');ev(11.4,'ok');

// ============================================================ 9. 落とし穴：発電機が起動しなかったら（＋試運転と燃料）
scene(15,'落とし穴：発電機が起動しなかったら',TAG,(u,d,t)=>{K.bg('grid',t);
  const tn=ug_map(u,[[.4,6],[2,12],[8.5,62],[10,66],[15,66]]),xn=ug_X(tn);
  ug_gantt(tn,true,56,250);
  ug_wave(314,66,tn,t,'商用の電圧',{col:GOLD,cut:[UG.out/UG.end,UG.back/UG.end]});
  ug_wave(382,66,tn,t,'サーバーに届く電圧',{cut:[UG.cap/UG.end,1],col:tn>=UG.cap?RED:GREEN});
  line(xn,306,xn,448,GOLD2,2,{a:.7,glow:GOLD});
  K.genset(180,590,{s:1.0,on:.3,t,label:'非常用発電機',sub:'起動できない'});K.cross(180,585,46,RED,seg(tn,UG.out+2,UG.out+3));
  K.battRack(480,590,{s:1.0,level:ug_lv(tn),label:'蓄電池',sub:tn<UG.cap?'放電中':'尽きた'});
  K.stamp('止まる',ug_X(82),415,RED,seg(u,8.6,9.4),{size:30});
  const a2=seg(u,10.4,11.2);
  K.clock(800,580,{s:.8,a:a2,label:'定期の試運転',h:10.5});
  // 燃料タンク（運転できる時間を決める）
  const fa=seg(u,11.4,12.2),fl=1-.5*seg(u,12,15);
  rr(1030,540,110,90,10,{stroke:GOLD,lw:2.6,a:fa,glow:GOLD,blur:8});rr(1036,546+78*(1-fl),98,78*fl,6,{fill:GOLD,a:fa*.55});
  K.fit('燃料',1085,660,150,17,INK,{w:700,a:fa});
  pill('運転できる時間を決める',1085,500,GOLD,{size:16,a:fa});
  pill('いざ、で起動できるように',800,500,GREEN,{size:16,a:a2});
  ug_note('時間の長さは、イメージ（数字は示さない）',seg(u,1,1.6))},'tense');
cap(.4,5,'もし、発電機が起動しなかったら。');
cap(5.2,9.6,'蓄電池が尽きた時点で、負荷は止まります。');
cap(10,14.8,'だから、定期の試運転と、燃料の備えが要ります。');ev(2.6,'no');ev(8.6,'alarm');ev(10.6,'tick');ev(11.8,'tick');

// ============================================================ 10. 切替の部品：ATS・STS・バイパス
function ug_scr(px,py,c,a){x.save();x.globalAlpha*=a;x.strokeStyle=c;x.lineWidth=2;x.fillStyle='rgba(8,16,30,1)';x.beginPath();x.moveTo(px-8,py-9);x.lineTo(px-8,py+9);x.lineTo(px+7,py);x.closePath();x.fill();x.stroke();x.beginPath();x.moveTo(px+9,py-9);x.lineTo(px+9,py+9);x.stroke();x.restore()}
scene(17,'切替の部品：ATS・STS・バイパス',TAG,(u,d,t)=>{K.bg('grid',t);
  const T=[['ATS','自動切替器','複数の電源を、自動で切り替える'],['STS','半導体の切替器','2 系統の電源を、高速に切り替える'],['バイパス給電','UPS を通さない道','UPS の回路を通さず、商用へ直結']],CX=[215,640,1065],A=[seg(u,.3,1),seg(u,4.6,5.4),seg(u,8.8,9.6)];
  T.forEach((q,i)=>{pill(q[0],CX[i],90,[BLUE,TEAL,GOLD][i],{size:21,a:A[i]});txt(q[1],CX[i],128,17,INK,{w:700,a:A[i]});K.fit(q[2],CX[i],160,380,16,DIM,{a:A[i]})});
  line(428,80,428,600,DIM,1.5,{dash:[8,8],a:A[1]});line(852,80,852,600,DIM,1.5,{dash:[8,8],a:A[2]});
  // ATS
  { const a=A[0],fail=u>=2.4,sel=ease(seg(u,3,3.6));
    ug_sym('grid',65,300,{it:{label:'商用',off:fail},t,a});ug_sym('gen',225,430,{it:{label:'発電機'},t,a});ug_sym('ats',225,300,{it:{sel,label:'ATS'},t,a});K.rack(365,300,{s:.55,on:1,t,a});
    ug_wire([[89,300],[204,300]],sel<.5?1:0,t,GOLD,a);ug_wire([[225,408],[225,320]],sel>.5?1:0,t,GOLD,a,false);ug_wire([[246,300],[336,300]],1,t,GOLD,a);
    K.cross(65,300,34,RED,seg(u,2.4,2.8)*a);pill('異常を見て、切り替える',215,520,BLUE,{size:17,a:seg(u,3.4,4)}) }
  // STS
  { const a=A[1],fail=u>=6.4,sel=u>=6.9?1:0;
    ug_sym('grid',500,250,{it:{label:'系統 1',off:fail},t,a});ug_sym('grid',500,380,{it:{label:'系統 2'},t,a});
    rr(600,262,100,96,8,{fill:'rgba(8,16,30,.92)',stroke:TEAL,lw:2.6,a,dash:[6,5],glow:TEAL,blur:8});
    ug_scr(636,285,sel?DIM:TEAL,a);ug_scr(636,340,sel?TEAL:DIM,a);line(660,285,670,285,sel?DIM:TEAL,2,{a});line(660,340,670,340,sel?TEAL:DIM,2,{a});line(670,285,670,340,TEAL,2,{a});line(670,310,700,310,TEAL,2,{a});
    ug_wire([[524,250],[560,250],[560,285],[600,285]],sel?0:1,t,GOLD,a);ug_wire([[524,380],[560,380],[560,340],[600,340]],sel?1:0,t,GOLD,a);ug_wire([[700,310],[760,310]],1,t,GOLD,a);K.rack(790,310,{s:.55,on:1,t,a});
    K.cross(500,250,34,RED,seg(u,6.4,6.8)*a);pill('高速',650,430,TEAL,{size:17,a:seg(u,7,7.6)});pill('半導体のスイッチ',650,230,TEAL,{size:15,a:seg(u,5.6,6.2)}) }
  // バイパス
  { const a=A[2],ph=u<10.4?0:(u<13?1:2),gOff=ph===2;
    ug_sym('grid',925,260,{it:{label:'商用',off:gOff},t,a});ug_sym('ups',1045,260,{it:{label:'UPS',off:ph>=1},t,a});K.rack(1190,260,{s:.55,on:ph===2?.2:1,t,a});
    ug_wire([[949,260],[975,260]],gOff?0:1,t,GOLD,a);ug_wire([[975,260],[1013,260]],ph===0?1:0,t,GOLD,a);ug_wire([[1075,260],[1130,260]],ph===0?1:0,t,GOLD,a);ug_wire([[1130,260],[1160,260]],ph===2?0:1,t,GOLD,a);
    ug_wire([[975,260],[975,390],[1130,390],[1130,260]],ph===1?1:0,t,GOLD,a);
    txt('保守のための道',1052,418,16,DIM,{a});
    if(ph===1)pill('UPS を止めても、給電は続く',1050,480,GREEN,{size:17,a:seg(u,10.6,11.2)});
    if(ph===2){K.cross(925,260,34,RED,seg(u,13,13.4));K.cross(1190,260,40,RED,seg(u,13.4,13.8));pill('停電すると、負荷が止まる',1050,480,RED,{size:17,a:seg(u,13,13.6)})} }
  pill('UPS があれば、保守のときも止まらない、とは限らない',640,620,GOLD,{size:19,a:seg(u,14.2,15)})},'tense');
cap(.4,4.6,'ATS は、複数の電源を自動で切り替えます。');
cap(4.8,8.6,'半導体で二系統を高速に切り替えるのが STS。');
cap(8.8,12.8,'保守バイパスなら、UPS を止めても給電できます。');
cap(13,16.8,'ただし、その間の停電には弱くなります。');ev(3.2,'whoosh');ev(7,'whoosh');ev(10.6,'ok');ev(13.2,'no');

// ============================================================ 11. 冗長の組み方：N、N+1、2N（箱の数で）
scene(14,'冗長の組み方：N・N+1・2N',TAG,(u,d,t)=>{K.bg('grid',t);
  const CX=[215,640,1065],NEED=2,D1=u>=4.6,D2=u>=9;
  const defs=[{n:'N（冗長なし）',pos:[[-60,325],[60,325]],dead:[D1?0:-1]},{n:'N+1（予備が 1 つ）',pos:[[-110,325],[0,325],[110,325]],dead:[D1?0:-1,D2?1:-1]},{n:'2N（独立した 2 系統）',pos:[[-60,245],[60,245],[-60,405],[60,405]],dead:[D1?0:-1,D2?1:-1]}];
  defs.forEach((D,i)=>{const a=seg(u,.4+i*.5,1.1+i*.5),cx=CX[i];
    pill(D.n,cx,92,[BLUE,GREEN,GOLD][i],{size:19,a});
    const dead=i===0?[D1?0:-1]:D.dead;
    D.pos.forEach((p,j)=>{const isD=dead.includes(j);K.upsBox(cx+p[0],p[1],{s:1.0,level:1,on:isD?.25:1,a});K.cross(cx+p[0],p[1],44,RED,isD?seg(u,i===0||j===0?4.6:9,(i===0||j===0?4.6:9)+.4)*a:0)});
    let ok;if(i<2){ok=D.pos.length-dead.filter(q=>q>=0).length>=NEED}else{const w=j=>!dead.includes(j);ok=(w(0)&&w(1))||(w(2)&&w(3))}
    if(i===2){txt('A 系',cx-135,245,17,INK,{w:700,a});txt('B 系',cx-135,405,17,INK,{w:700,a})}
    const sa=seg(u,i===0?5:(i===1&&!D2?5:(D1?5:99)),6)*0+ (D1?seg(u,i<2?5:5,5.8):0);
    pill(ok?(i===2&&D2?'B 系で支えられる':'支えられる'):'足りない',cx,520,ok?GREEN:RED,{size:19,a:sa*a});
    if(i===2)txt('（2 系統が分かれていることが前提）',cx,562,15,DIM,{a:a*seg(u,9.6,10.2)})});
  txt('N ＝ 負荷を支えるのに必要な数（この例では 2。説明用の例）',640,625,17,DIM,{a:seg(u,1.5,2.2)});
  ug_note('説明用の例',seg(u,1,1.6))},'cool');
cap(.4,4.6,'冗長は、必要な数に予備を足す、持ち方の話です。');
cap(4.8,8.6,'一台壊れても、N+1 なら支えられます。');
cap(8.8,12.8,'二台で N+1 は足りず。2N は A 系ごと止まっても動く。');ev(1,'tick');ev(4.8,'no');ev(9.2,'no');ev(10,'ok');

// ============================================================ 12. 蓄電の種類
scene(14,'蓄電の種類：鉛・リチウムイオン・ラック内',TAG,(u,d,t)=>{K.bg('paper',t);
  const CX=[215,640,1065],H=[['鉛蓄電池',GREEN],['リチウムイオン電池',TEAL],['ラック内の蓄電（BBU）',BLUE]];
  H.forEach((q,i)=>pill(q[0],CX[i],92,q[1],{size:20,a:seg(u,.3+i*.4,.9+i*.4)}));
  const a1=seg(u,.6,1.2),a2=seg(u,1,1.6),a3=seg(u,1.4,2);
  K.battRack(CX[0],230,{s:1.5,level:.85,a:a1});K.battRack(CX[1],230,{s:1.0,level:.85,a:a2});
  // BBU：ラックの中の 1 シェルフ、6 台（5+1）
  { const cx=CX[2],a=a3,bad=u>=8.6?2:-1;
    rr(cx-95,150,190,160,8,{stroke:DIM,lw:2.4,a,fill:'rgba(8,16,30,.7)'});txt('48 V 給電のラック',cx,170,15,DIM,{a});
    rr(cx-84,195,168,74,6,{stroke:BLUE,lw:2.4,a,glow:BLUE,blur:8});
    for(let j=0;j<6;j++){const px=cx-76+j*26,dead=j===bad;rr(px,206,22,52,3,{fill:dead?'rgba(240,117,106,.25)':'rgba(143,211,166,.4)',stroke:dead?RED:GREEN,lw:2,a});if(dead)K.cross(px+11,232,18,RED,seg(u,8.6,9)*a)}
    txt('1 シェルフ ＝ 6 台',cx,290,16,INK,{w:700,a});
    pill(bad>=0?'5 台で支える（5 ＋ 1）':'6 台 ＝ 5 ＋ 1',cx,332,bad>=0?GREEN:BLUE,{size:17,a}) }
  const L=[['同じ容量で、重く、場所を取る傾向','劣化と交換を、計画する','温度が高いと、劣化が進む'],['同じ容量で、軽く、小さい傾向','電池管理システムで監視する','発熱が連鎖するおそれ'],['ラックごとに、電池を持つ','OCP の Open Rack V3 に仕様がある','故障の影響は、そのラックの範囲']];
  L.forEach((r,i)=>r.forEach((s,j)=>K.fit(s,CX[i],405+j*44,390,18,INK,{a:seg(u,3+i*.6+j*.8,3.6+i*.6+j*.8)})));
  pill('蓄電池は、発熱・発火・有害なガスのおそれ。設置・保管・交換は、消防法令と製造者の指示に従う',640,600,GOLD,{size:16,a:seg(u,10,10.8)});
  txt('傾向の整理です。優劣ではなく、具体的な値は製品の仕様で確かめます',640,650,16,DIM,{a:seg(u,10.6,11.4)})},'warm');
cap(.4,4.8,'蓄電池は、鉛とリチウムイオンが使われます。');
cap(5,9,'劣化と交換があり、温度の影響を受けます。');
cap(9.2,13.6,'ラック内の BBU は、五つに予備一つ。');ev(.8,'tick');ev(1.8,'tick');ev(8.6,'no');

// ============================================================ 13. 実務者の見方
scene(13,'引合いと設計で、確かめること',TAG,(u,d,t)=>{K.bg('grid',t);
  txt('引合いや設計で、確かめること',60,70,24,GOLD2,{al:'left',w:800,a:seg(u,.3,.9)});
  K.checklist(60,110,640,[{label:'蓄電池が持つ時間',sub:'発電機の引受けまでの時間より、十分に長いか'},{label:'UPS の保守のとき',sub:'負荷は、どう守られるか'},{label:'蓄電池の種類',sub:'消防法令の届出は、要るか'},{label:'蓄電池と燃料の量',sub:'所轄の消防機関との協議事項'}],seg(u,1,8)*4,{rowH:96,col:BLUE});
  // 長短の関係（イメージ）
  const sc=7.6,bx=760,a=seg(u,1.2,2);
  txt('時間の長短（イメージ）',bx,130,19,INK,{al:'left',w:800,a});
  txt('発電機が引き受けるまで',bx,200,17,UG_C.gen,{al:'left',w:700,a});
  rr(bx,215,(UG.sw-UG.out)*sc*seg(u,2,3),36,6,{fill:UG_C.gen,a:.8,glow:UG_C.gen,blur:8});
  txt('蓄電池が持てる時間',bx,300,17,UG_C.bat,{al:'left',w:700,a:seg(u,3,3.6)});
  rr(bx,315,(UG.cap-UG.out)*sc*seg(u,3.2,4.4),36,6,{fill:UG_C.bat,a:.8,glow:UG_C.bat,blur:8});
  const g=seg(u,4.6,5.4);
  line(bx+(UG.sw-UG.out)*sc,198,bx+(UG.sw-UG.out)*sc,360,GOLD2,2,{dash:[6,5],a:g});
  pill('余裕',bx+((UG.sw-UG.out)+(UG.cap-UG.out))/2*sc,385,GREEN,{size:18,a:g});
  pill('蓄電池 ＞ 引受けまで',bx+170,440,GOLD,{size:18,a:seg(u,6,6.8)});
  ug_note('時間の長さは、イメージ（数字は示さない）',seg(u,1,1.6))},'cool');
cap(.4,5,'引合いや設計では、まず、時間の長短を確かめます。');
cap(5.2,12.4,'保守のときの守り方。電池の種類と、消防の届出。');ev(1.6,'tick');ev(2.8,'tick');ev(4,'tick');ev(5,'ok');

// ============================================================ 14. まとめ
scene(10,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});K.recap(u,['停電の直後は、蓄電池が受け持つ','発電機が整ったら、切替器で引き受ける','商用が安定してから、商用へ戻す','蓄電池の時間は、引受けまでより長く'],{col:BLUE,t0:.6,step:1.3})},'bright');
cap(.4,5,'蓄電池がつなぎ、発電機が引き受け、商用へ戻る。');
cap(5.4,9.6,'蓄電池の時間は、引受けまでより長く設計します。');ev(.8,'tick');ev(2.1,'tick');ev(3.4,'tick');ev(4.7,'ok');

// ============================================================ 15. しめ
scene(14,'',TAG,(u,d,t)=>{endcard(u,t,'停電のあとも、止めない。','無停電電源・蓄電・非常用発電');
  pill('しくみの説明で、作業の手順書ではありません。作業は有資格者が行います',640,480,GOLD,{size:19,a:seg(u,3,3.8)});
  pill('蓄電池と燃料は、所轄の消防機関に確認します',640,540,GREEN,{size:17,a:seg(u,5,5.8)})},'bright');
cap(.8,7.4,'しくみの説明で、手順書ではありません。作業は、法令で定められた有資格者が行います。');
cap(7.8,13.2,'蓄電池と燃料は、所轄の消防機関に確認します。');ev(2,'big');ev(7.8,'ping');
