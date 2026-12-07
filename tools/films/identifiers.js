const TAGI=['IDENTIFIERS',GOLD];
function idTag(px,py,w,h,col,a,kind,name,sub){card(px,py,w,h,col,a,0);circ(px+24,py+h/2,7,col,{stroke:1,lw:2.5,a});txt(kind,px+48,py+26,18,col,{al:'left',w:900,a});txt(name,px+48,py+56,28,INK,{al:'left',w:900,a});if(sub)txt(sub,px+48,py+h-18,14,DIM,{al:'left',w:700,a})}
function idPhone(px,py,s,a=1,o={}){rr(px-45*s,py-80*s,90*s,160*s,14*s,{fill:'rgba(8,16,30,.96)',stroke:INK,lw:3,a,glow:o.glow});rr(px-37*s,py-62*s,74*s,118*s,6*s,{fill:'rgba(92,195,199,.12)',a});circ(px,py+68*s,5*s,DIM,{a})}
function idSwap(cx,cy,w,h,k,A,B){const o=1-k;if(o>0){const y=cy+k*46;card(cx-w/2,y-h/2,w,h,A[1],o*.9,0);txt(A[0],cx,y,22,A[1],{w:900,a:o})}if(k>0){const y=cy-(1-k)*46;card(cx-w/2,y-h/2,w,h,B[1],k,1);txt(B[0],cx,y,22,B[1],{w:900,a:k})}}
function idNm(px,py,parts,size,u,t0,gap){let cx=px;parts.forEach((p,i)=>{const a=seg(u,t0+i*gap,t0+i*gap+.4);txt(p[0],cx,py,size,p[1],{al:'left',w:900,a});cx+=tw(p[0],size,900)})}

scene(5,'',TAGI,(u,d,t)=>{bgPlant(t);const a=seg(u,.4,1.2);const T=[['IMSI',160,260,GOLD],['MSISDN',1000,250,TEAL],['IMEI',240,500,GREEN],['GUTI',1040,470,BLUE],['TAI',620,540,RED]];T.forEach((k,i)=>{const b=out(seg(u,.2+i*.15,.9+i*.15));card(k[1]-90,k[2]-34,180,68,k[3],b*.55,0);txt(k[0],k[1],k[2],26,k[3],{w:900,a:b*.55})});title('識別子','回線・端末・居場所を、どの名前で呼ぶか',a,{y:330,size:84})},'warm');
cap(.5,4.6,'網の中では、いくつもの「名前」が飛びかっている。どれが何を指すのか、見分けてみよう。');ev(.6,'ding');

scene(12,'名札を5つに分ける',TAGI,(u,d,t)=>{bgPlant(t);
  const L=[[60,130,GOLD,'回線の名前','IMSI','事業者が SIM に書きこむ'],[60,290,TEAL,'電話番号','MSISDN','事業者が IMSI と対応づける'],[60,450,GREEN,'端末本体の名前','IMEI／IMEISV','端末の製造者が決める']];
  const R=[[860,200,BLUE,'一時的な名前','GUTI','MME が割り当てる'],[860,380,RED,'居場所の名前','TAI・ECGI','事業者が基地局に設定する']];
  const all=L.concat(R);const P=[640,340];
  all.forEach((k,i)=>{const a=out(seg(u,.8+i*1.3,1.5+i*1.3)),ex=k[0]<500?k[0]+360:k[0];line(ex,k[1]+52,P[0]+(k[0]<500?-62:62),P[1]+(k[0]<500?(k[1]-290)*.2:(k[1]-290)*.2),k[2],3,{a:a*.7})});
  idPhone(P[0],P[1],1.15,1,{glow:BLUE});chip(P[0],P[1]-6,46);txt('端末',P[0],P[1]+112,16,INK,{w:900});
  all.forEach((k,i)=>{const a=out(seg(u,.8+i*1.3,1.5+i*1.3));idTag(k[0],k[1],360,104,k[2],a,k[3],k[4],k[5])});
  pill('覚える軸は3つ。何を指すか、だれが決めるか、どの場面で見えるか',640,612,GOLD,{a:seg(u,8,8.6),size:18})},'warm');
cap(.5,6.5,'名前は、指すものごとに分けて考える。回線、電話番号、端末本体、一時的な名前、居場所。');
cap(6.8,11.5,'覚える軸は3つだ。何を指す名前か、だれが決めたか、どの場面で使われるか。');for(let i=0;i<5;i++)ev(.8+i*1.3,'tick');ev(8,'ok');

scene(12,'IMSI ＝ 回線の、変わらない名前',TAGI,(u,d,t)=>{bgPlant(t);const X=190,S=[['MCC','3 桁',210,GOLD],['MNC','2 桁か 3 桁',210,TEAL],['MSIN','加入者の番号',480,BLUE]];let cx=X;
  S.forEach((s,i)=>{const a=out(seg(u,.6+i*.9,1.3+i*.9));rr(cx,190,s[2]-8,84,12,{fill:'rgba(8,16,30,.96)',stroke:s[3],lw:3,a});txt(s[0],cx+(s[2]-8)/2,222,26,INK,{w:900,a});txt(s[1],cx+(s[2]-8)/2,252,16,s[3],{w:700,a});cx+=s[2]});
  txt('最大 15 桁の数字',640,160,20,GOLD,{w:900,a:seg(u,.4,1)});
  const b=seg(u,3.6,4.4);if(b>0){path([[X,306],[X,318],[X+412,318],[X+412,306]],b,GOLD2,3);txt('PLMN ID（この章の例では 001-01）',X+206,346,18,GOLD2,{w:900,a:b})}
  const e=seg(u,5.6,6.4);rr(190,410,220,90,14,{fill:'rgba(8,16,30,.96)',stroke:GOLD,lw:3,a:e});txt('SIM（USIM）',300,455,22,INK,{w:900,a:e});rr(870,410,220,90,14,{fill:'rgba(8,16,30,.96)',stroke:BLUE,lw:3,a:e});txt('HSS',980,455,22,INK,{w:900,a:e});
  line(410,455,870,455,GOLD,4,{a:e});lockIcon(640,455,40,GOLD,e);txt('同じ IMSI を持つのは、この2つだけ',640,404,17,INK,{w:700,a:e});
  pill('HSS は、IMSI で加入者を引く',640,548,BLUE,{a:seg(u,7.4,8),size:18});pill('盗み見られると追跡される。だから空中では、GUTI を使う',640,596,RED,{a:seg(u,9.2,9.8),size:18})},'deep');
cap(.5,6.4,'IMSIは、最大15桁の数字だ。国の番号と事業者の番号に、加入者の番号が続く。前の2つを合わせて、PLMN IDと呼ぶ。');
cap(6.7,11.5,'これを持つのは、SIMとHSSだけ。変わらない名前なので、盗み見られると、端末を追跡されてしまう。');ev(.6,'tick');ev(1.5,'tick');ev(2.4,'tick');ev(3.8,'ok');ev(9.2,'alarm');

scene(14,'GUTI ＝ 一時の名札を、付け替える',TAGI,(u,d,t)=>{bgPlant(t);const PX=190,PY=390,MX=1050,AY=390;
  line(270,AY,935,AY,DIM,2,{dash:[5,9]});txt('空中（だれにでも聞こえる）',600,AY+34,16,DIM,{w:700});
  const k1=seg(u,6.2,6.8),k2=seg(u,11,11.6);idPhone(PX,PY,1.0,1);
  if(u<6.5)idSwap(PX,255,190,56,k1,['IMSI',GOLD],['GUTI',BLUE]);else idSwap(PX,255,190,56,k2,['GUTI',BLUE],['GUTI（新）',GREEN]);
  rr(MX-110,AY-60,220,120,14,{fill:'rgba(8,16,30,.96)',stroke:BLUE,lw:3});txt('MME',MX,AY-12,26,INK,{w:900});txt('一時の名前を決める係',MX,AY+22,14,DIM,{w:700});
  if(u>1.4&&u<3.6)packet([[270,AY],[935,AY]],seg(u,1.4,3.6),'初回は IMSI',RED);if(u>4.2&&u<6.2)packet([[935,AY],[270,AY]],seg(u,4.2,6.2),'GUTI を渡す',BLUE);
  if(u>7.6&&u<9.4)packet([[270,AY],[935,AY]],seg(u,7.6,9.4),'GUTI',BLUE);if(u>9.7&&u<11.2)packet([[935,AY],[270,AY]],seg(u,9.7,11.2),'新しい GUTI',GREEN);
  txt('初めてつなぐとき',PX,PY+112,16,GOLD,{w:900,a:seg(u,.6,1.2)*(1-seg(u,6.4,6.8))});txt('ふだんは、GUTI',PX,PY+112,16,BLUE,{w:900,a:seg(u,6.8,7.4)*(1-seg(u,10.8,11.2))});txt('付け替えたあと',PX,PY+112,16,GREEN,{w:900,a:seg(u,11.2,11.8)});
  pill('GUTI は、MME が決める一時の値',640,560,BLUE,{a:seg(u,5,5.6),size:18});pill('古い名前を使い続けると、同じ端末だと追跡されうる',640,610,RED,{a:seg(u,11.8,12.4),size:18})},'cool');
cap(.5,6.4,'初めてつなぐとき、端末はIMSIを名のることがある。受けたMMEは、一時の名前、GUTIを端末に渡す。');
cap(6.7,13.5,'それ以後は、GUTIで名のる。MMEは、ときどき新しいGUTIに付け替える。古いまま使い続けると、同じ端末だと追跡されうる。');ev(1.4,'whoosh');ev(4.2,'whoosh');ev(6.4,'ok');ev(7.6,'tick');ev(9.7,'whoosh');ev(11,'ok');

scene(11,'GUTI の中身 ＝ 割り当てた MME が分かる',TAGI,(u,d,t)=>{bgPlant(t);const S=[['MCC＋MNC','',150,GOLD],['MMEGI','16 ビット',190,TEAL],['MMEC','8 ビット',100,BLUE],['M-TMSI','32 ビット',380,GREEN]];let cx=210;const X0=210,pos=[];
  S.forEach((s,i)=>{const a=out(seg(u,.6+i*.7,1.3+i*.7));rr(cx,260,s[2]-6,90,10,{fill:'rgba(8,16,30,.96)',stroke:s[3],lw:3,a});txt(s[0],cx+(s[2]-6)/2,s[1]?292:305,s[2]<120?18:22,INK,{w:900,a});if(s[1])txt(s[1],cx+(s[2]-6)/2,324,15,s[3],{w:700,a});pos.push(cx);cx+=s[2]});
  txt('GUTI',150,305,22,GOLD,{w:900,a:seg(u,.4,1)});
  const g=seg(u,3.6,4.4);if(g>0){path([[X0,236],[X0,222],[X0+434,222],[X0+434,236]],g,GOLD2,3);txt('GUMMEI（割り当てた MME が分かる）',X0+217,196,18,GOLD2,{w:900,a:g})}
  txt('MME の中で、端末を指す番号',840,222,16,GREEN,{w:700,a:seg(u,3.6,4.4)});
  const s=seg(u,6,6.8);if(s>0){path([[pos[2],376],[pos[2],390],[pos[3]+374,390],[pos[3]+374,376]],s,BLUE,3);txt('S-TMSI ＝ MMEC ＋ M-TMSI（40 ビット）',(pos[2]+pos[3]+374)/2,422,20,BLUE,{w:900,a:s})}
  pill('無線で、呼び出しと接続の要求に使う短い形',640,488,BLUE,{a:seg(u,7.4,8),size:18});pill('PLMN と MMEGI を省いて、無線の資源を節約する',640,538,TEAL,{a:seg(u,8.8,9.4),size:17})},'deep');
cap(.5,5.6,'GUTIは、MMEの番号と、その中の端末の番号でできている。端末が古いGUTIを送ると、新しいMMEは、割り当てた相手を割り出せる。');
cap(5.9,10.5,'その下位40ビットが、S-TMSIだ。無線の資源を節約するため、PLMNとMMEGIを省いた短い形で、呼び出しに使う。');for(let i=0;i<4;i++)ev(.6+i*.7,'tick');ev(3.8,'ok');ev(6.2,'ok');

scene(12,'居場所の名前 ＝ 大きな単位と、小さな単位',TAGI,(u,d,t)=>{bgPlant(t);const X0=60,Y0=200,CW=100,CH=74;
  const hiC=[2,1];
  for(let r=0;r<4;r++)for(let c=0;c<6;c++){const a=out(seg(u,.3+(r*6+c)*.04,.9+(r*6+c)*.04)),ta=seg(u,2.6,3.4),col=c<3?GOLD:TEAL;const hi=c===hiC[0]&&r===hiC[1]&&u>6;rr(X0+c*CW,Y0+r*CH,CW-8,CH-8,10,{fill:hi?'rgba(143,211,166,.35)':(ta>0?(c<3?'rgba(217,184,74,.14)':'rgba(92,195,199,.14)'):'rgba(8,16,30,.9)'),stroke:hi?GREEN:(ta>0?col:DIM),lw:hi?4:2,a,glow:hi?GREEN:null})}
  if(u>=6){const a=seg(u,6,6.6);txt('このセル',X0+hiC[0]*CW+46,Y0+hiC[1]*CH+33,15,GREEN,{w:900,a})}
  const ta=seg(u,2.6,3.4);txt('トラッキングエリア',X0+146,Y0-18,17,GOLD,{w:900,a:ta});txt('トラッキングエリア',X0+446,Y0-18,17,TEAL,{w:900,a:ta});
  const L=seg(u,9,9.8);if(L>0){rr(X0-10,Y0-8,CW*6+12,CH*4+6,16,{stroke:BLUE,lw:3,a:L,glow:BLUE});txt('TAI list ＝ この端末の登録範囲',X0+300,Y0+CH*4+28,19,BLUE,{w:900,a:L})}
  const w=seg(u,4.4,5);if(w>0&&u<6){for(let i=0;i<3;i++){const p=((t*.5)+i/3)%1;circ(X0+hiC[0]*CW+46,Y0+hiC[1]*CH+33,12+p*50,GREEN,{stroke:1,lw:2,a:(1-p)*.7*w})}}
  [['TAI（大きな単位）',GOLD,2.6,['PLMN ID ＋ TAC（16 ビット）','セルは、自分の TAC を放送している']],['ECGI（セルの名前）',GREEN,6,['PLMN ID ＋ ECI（28 ビット）','ECI ＝ eNodeB ID（20）＋ セル ID（8）','（一般的な読み方）']],['TAI list（登録範囲）',BLUE,9,['MME が端末に割り当てる。最大 16 個','の TAI を並べて、その範囲で呼び出す']]].forEach((c,i)=>{const a=out(seg(u,c[2],c[2]+.7)),py=[190,322,472][i],h=[112,138,112][i];card(710,py,520,h,c[1],a,0);txt(c[0],734,py+28,21,c[1],{al:'left',w:900,a});c[3].forEach((l,k)=>txt(l,734,py+60+k*24,15,INK,{al:'left',w:700,a}))})},'road');
cap(.5,5.8,'居場所は、2段で名づけられる。まず、いくつものセルをまとめた、大きな単位。TAIだ。セルは自分のTACを放送している。');
cap(6.1,11.5,'もう1つが、セルそのものの名前、ECGI。MMEは端末に、TAIを並べた一覧を渡し、その範囲で呼び出す。');ev(2.6,'tick');ev(6,'ok');ev(9,'ok');

scene(11,'名前が、探す相手の住所になる',TAGI,(u,d,t)=>{bgPlant(t);
  const R=[[170,'TAI','TAC 0x1234','PLMN 001-01（例）',GOLD,[['tac-lb34',GOLD],['.tac-hb12',TEAL],['.tac',INK],['.epc',INK],['.mnc001',BLUE],['.mcc001',BLUE],['.3gppnetwork.org',INK]],'S-GW や MME','下位バイト（34）、上位バイト（12）の順。MNC は 3 桁にそろえる',.6],[390,'APN','internet','接続先の名前',BLUE,[['internet',BLUE],['.apn',INK],['.epc',INK],['.mnc001',BLUE],['.mcc001',BLUE],['.3gppnetwork.org',INK]],'P-GW','APN から作った名前で、P-GW を探す',5.4]];
  R.forEach(r=>{const y=r[0],t0=r[8],a=out(seg(u,t0,t0+.6));idTag(60,y,290,104,r[4],a,r[1],r[2],r[3]);
    arrow(354,y+30,376,y+30,DIM,{a,lw:3});idNm(388,y+30,r[5],22,u,t0+.8,.45);txt(r[7],388,y+66,15,DIM,{al:'left',w:700,a:seg(u,t0+3,t0+3.6)});
    const e=seg(u,t0+3.8,t0+4.4);txt('DNS で引くと',388,y+104,16,DIM,{al:'left',w:700,a:e});arrow(500,y+104,540,y+104,DIM,{a:e,lw:3});rr(550,y+80,240,48,12,{fill:'rgba(8,16,30,.96)',stroke:GREEN,lw:3,a:e});txt(r[6],670,y+104,22,INK,{w:900,a:e})});
  pill('数字は説明用の例',1130,590,DIM,{a:.8,size:14});pill('名前の部品を組み立てて、DNS で相手を探す',560,590,GOLD,{a:seg(u,9.6,10.2),size:18})},'cool');
cap(.5,5.2,'居場所の名前は、探す相手の住所にもなる。TACの下位バイト、上位バイトの順に並べ、DNSで引くと、S-GWやMMEが見つかる。');
cap(5.5,10.5,'接続先の名前、APNも同じだ。APNから名前を作り、DNSで引いて、P-GWを探す。');ev(.6,'tick');ev(4.4,'ok');ev(5.4,'tick');ev(9.2,'ok');

scene(11,'ほかの名前 ＝ 接続先と、通り道',TAGI,(u,d,t)=>{bgPlant(t);const C=[['APN','どこにつなぐかの名前',['internet や ims など。','事業者と端末が決める'],BLUE],['EPS Bearer ID','通り道（ベアラ）の番号',['5〜15 を使うので、','1台につき最大 11 本。MME が割り当てる'],GOLD],['TEID','トンネルの端点の名前',['受け取る側が割り当てる。','IP アドレスとセットで運ぶ'],TEAL],['QCI と ARP','品質の名前',['QCI は、パケットの扱いを代表する番号。','ARP は、足りないときの優先度'],GREEN]];
  C.forEach((c,i)=>{const a=out(seg(u,.6+i*1.8,1.3+i*1.8)),px=100+(i%2)*560,py=140+Math.floor(i/2)*200;card(px,py,520,176,c[3],a);txt(c[0],px+32,py+38,27,c[3],{al:'left',w:900,a});txt(c[1],px+32,py+80,18,INK,{al:'left',w:900,a});c[2].forEach((l,k)=>txt(l,px+32,py+114+k*26,16,INK,{al:'left',w:700,a}))});
  pill('スマホは、internet 系と、VoLTE 用の ims の、2つの接続を持つのが一般的',640,590,GOLD,{a:seg(u,8,8.6),size:17})},'road');
cap(.5,6.4,'接続先の名前はAPN。通り道の番号はEBIで、5から15まで。トンネルの端点の名前はTEIDで、受け取る側が決める。');
cap(6.7,10.5,'品質の名前は、QCIとARP。スマホは、internet系と、VoLTE用のimsという、別の接続を持つのが一般的だ。');for(let i=0;i<4;i++)ev(.6+i*1.8,'tick');ev(8,'ok');

scene(10,'取りちがえやすいところ',TAGI,(u,d,t)=>{bgPlant(t);R3(u,[['GUTI は、端末の恒久の名前ではない','MME が決める値で、付け替わる。別の GUTI でも、別の端末とは限らない',BLUE],['EBI と QCI は、別もの','EBI は通り道の番号、QCI は種類。5 と 9 が並びやすく、まぎらわしい',GOLD],['MNC の桁数','2 桁と 3 桁は別の網になりうる。名前の組み立てでは 3 桁にそろえる',TEAL]],'名前の持ち主と、決める人を、確かめる',GOLD)},'bright');
cap(.5,5.6,'GUTIは付け替わる。別のGUTIが来ても、別の端末とは限らない。EBIとQCIも、別ものだ。');
cap(5.9,9.5,'MNCは、2桁と3桁で別の網になりうる。名前を組み立てるときだけ、3桁にそろえる。');for(let i=0;i<3;i++)ev(.6+i*2.6,'ok');

scene(14,'',TAGI,(u,d,t)=>{endcard(u,t,'名札は、付け替わる。','識別子：何を指し、だれが決め、どこで見えるかで見分ける')},'bright');
cap(.8,6.5,'5Gでは、これらの名前の呼び方も変わる。けれど、見分ける軸は同じだ。');ev(2,'big');
