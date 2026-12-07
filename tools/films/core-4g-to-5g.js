const TAG5=['REBUILDING THE CORE',BLUE];
function mini(cx,gy,sc,o={}){x.save();x.translate(cx,gy);x.scale(sc,sc);car(0,0,Object.assign({lights:1},o));x.restore()}
function blk(px,py,label,col,a=1,w=180){rr(px,py,w,44,8,{fill:'rgba(8,16,30,.96)',stroke:col,lw:2.5,a,glow:col,blur:10});txt(label,px+w/2,py+23,17,INK,{w:700,a})}
const BL=[['登録・移動',GOLD,[160,330],[130,236]],['セッションの指示',GOLD,[160,400],[490,206]],['転送の指示',GOLD,[430,330],[490,254]],['運ぶ',TEAL,[430,400],[400,436]],['出入口の指示',GOLD,[700,330],[490,302]],['運ぶ',TEAL,[700,400],[640,436]],['加入者データ',BLUE,[970,365],[870,236]]];
const OLD=[[150,'MME'],[420,'S-GW'],[690,'P-GW'],[960,'HSS']];
function oldCity(a){OLD.forEach(o=>{rr(o[0],280,200,200,6,{stroke:'rgba(200,214,235,.7)',lw:2.5,a,fill:'rgba(8,16,30,.4)'});x.save();x.globalAlpha=a;x.strokeStyle='rgba(200,214,235,.7)';x.lineWidth=2.5;x.beginPath();x.moveTo(o[0]-10,280);x.lineTo(o[0]+100,236);x.lineTo(o[0]+210,280);x.stroke();x.restore();txt(o[1],o[0]+100,304,22,INK,{w:900,a})});line(100,480,1210,480,'rgba(92,195,199,.5)',2,{a})}
function newCity(a){txt('指示を出す側（制御）',110,122,19,GOLD2,{al:'left',w:900,a});txt('運ぶ側（ユーザーデータ）',110,404,19,TEAL,{al:'left',w:900,a});
  [[110,176,220,130,'AMF',GOLD],[470,176,220,190,'SMF',GOLD],[850,176,220,130,'UDM',BLUE]].forEach(f=>{rr(f[0],f[1],f[2],f[3],14,{stroke:f[5],lw:3,a,fill:'rgba(8,16,30,.5)',dash:[10,6]});txt(f[4],f[0]+8,f[1]-16,20,f[5],{al:'left',w:900,a})});
  rr(380,420,460,104,14,{stroke:TEAL,lw:3,a,fill:'rgba(8,16,30,.5)',dash:[10,6]});txt('UPF',824,506,20,TEAL,{al:'right',w:900,a})}

scene(6,'',TAG5,(u,d,t)=>{bgSky(t,.03,0);mini(250,540,.9);tower(900,540,200,'',{on:.7});title('4Gから5Gへ','コアネットワークの建て替え',seg(u,.6,1.6),{y:230,size:84})},'warm');
cap(1,5.6,'電波が5Gになった。では、その奥にあるコアは、どう変わったのか。');ev(.6,'ping');

scene(13,'4Gの街 ＝ 役割の決まった建物が並ぶ',TAG5,(u,d,t)=>{bgPlant(t);txt('4Gのコア（EPC）',110,150,24,INK,{al:'left',w:900,a:seg(u,.3,.9)});oldCity(seg(u,.3,1));
  BL.forEach((b,i)=>blk(b[2][0],b[2][1],b[0],b[1],seg(u,1.4+i*.35,1.9+i*.35)));
  const m=seg(u,7,7.6);if(m>0)for(const px of[420,690]){rr(px-8,318,216,138,10,{stroke:RED,lw:3,a:m*(.6+.4*Math.sin(u*5)),dash:[8,6]})}pill('指示と運搬が、同じ建物に同居',655,560,RED,{a:m,size:18})},'cool');
cap(.5,6,'4Gのコアは、役割の決まった建物が並ぶ街だ。');cap(6.3,12.5,'ひとつの建物の中に、指示を出す仕事と、データを運ぶ仕事が同居している。');ev(1.4,'tick');ev(2.1,'tick');ev(2.8,'tick');ev(3.5,'tick');ev(7,'no');

scene(13,'一歩目 ＝ アンテナだけ5Gにする（NSA）',TAG5,(u,d,t)=>{bgSky(t,.4,0);const an=ant(250),r=out(seg(u,2,3.2)),TL=[520,340],TN=[700,300];
  rr(880,110,330,90,14,{fill:'rgba(8,16,30,.94)',stroke:BLUE,lw:3});txt('4Gのコア（EPC）',1045,140,22,INK,{w:900});txt('そのまま',1045,172,17,GOLD2,{w:700});
  line(TL[0],TL[1],880,170,TEAL,3,{a:.8,dash:[10,8],off:-u*50});if(r>=1)line(TN[0],TN[1],880,150,GREEN,3,{a:.9,dash:[10,8],off:-u*90});
  tower(520,540,200,'LTEの基地局',{});x.save();x.beginPath();x.rect(600,540-250*r,200,250*r+40);x.clip();tower(700,540,240,'5Gの基地局（追加）',{col:GREEN,lc:GREEN});x.restore();
  waves(an,TL,t,TEAL,.7,2);if(r>=1)waves(an,TN,t,GREEN,.9,3);car(250,540,{lights:1});
  pill('つなぎ役はLTE',400,300,TEAL,{a:seg(u,4,4.5),size:16});pill('速さは5Gで上乗せ',560,250,GREEN,{a:seg(u,5,5.5),size:16});banner('NSA：アンテナだけ5G',GREEN,win(u,6.4,12.4,.3),440,28)},'road');
cap(.5,6,'5Gの最初の一歩は、アンテナだけを足すこと。コアは4Gのまま。NSAと呼ぶ。');cap(6.3,12.5,'速くはなる。けれど、できることは4Gのコアの範囲にとどまる。');ev(2,'whoosh');ev(3.2,'ding');ev(6.4,'ok');

scene(16,'二歩目 ＝ 指示と運搬を分けて建て替える（SA）',TAG5,(u,d,t)=>{bgPlant(t);const m=ease(seg(u,3,7)),na=seg(u,6.4,7.4);oldCity(1-seg(u,2,3.4));newCity(na);
  txt('4Gのコア（EPC）',110,150,24,INK,{al:'left',w:900,a:1-seg(u,2,3)});
  BL.forEach((b,i)=>{const k=ease(clamp(m*1.3-i*.04));blk(b[2][0]+(b[3][0]-b[2][0])*k,b[2][1]+(b[3][1]-b[2][1])*k,b[0],b[1])});
  line(580,366,580,420,GOLD,3,{a:seg(u,9,9.6),dash:[6,6],off:-u*30});pill('SMFがUPFに指示する',760,392,GOLD2,{a:seg(u,9,9.6),size:16});banner('5Gコア（SA）',BLUE,win(u,11,15.6,.3),600,28)},'deep');
cap(.5,5.6,'次の一歩が建て替えだ。指示を出す仕事と、運ぶ仕事を、きっぱり分ける。');cap(5.9,10.6,'指示の側はAMF、SMF、UDM。運ぶ側はUPF。');cap(10.9,15.5,'コアまで新しくしたこの姿を、SAと呼ぶ。');ev(2,'thud');ev(3,'whoosh');ev(5,'whoosh');ev(7,'big');ev(9,'click');

scene(13,'呼び合う ＝ 機能は部品になった',TAG5,(u,d,t)=>{bgPlant(t);const F=[[60,'AMF','登録・移動',GOLD],[260,'SMF','セッション',GOLD],[460,'UDM','加入者データ',BLUE],[660,'PCF','ルール',TEAL],[860,'NRF','機能の名簿',GREEN]],nx=1110,na=out(seg(u,8,9));
  line(70,350,1250,350,'rgba(127,168,245,.25)',22);line(70,350,1250,350,BLUE,3,{glow:BLUE,dash:[14,10],off:-u*60});txt('共通の通り道（機能どうしがサービスとして呼び合う）',660,392,18,BLUE,{w:700});
  F.forEach((f,i)=>{const a=seg(u,.3+i*.3,.8+i*.3);box(f[0],190,180,90,f[1],f[3],{ly:34,sub:f[2],size:24,a});line(f[0]+90,280,f[0]+90,350,f[3],2.5,{a})});
  if(na>0){x.save();x.globalAlpha=na;box(nx-40,190-80*(1-na),150,90,'新機能',RED,{ly:34,sub:'あとから追加',size:22});x.restore();line(nx+35,280,nx+35,350,RED,2.5,{a:seg(u,9,9.4)})}
  packet([[150,280],[150,350],[350,350],[350,280]],seg(u,2.4,4.6),'セッションを作って',GOLD);packet([[350,280],[350,350],[550,350],[550,280]],seg(u,5,7),'契約の内容は？',BLUE);
  box(260,480,180,70,'UPF',TEAL,{ly:35,size:24});line(350,412,350,480,TEAL,2.5,{dash:[6,6],off:-u*30});pill('差すだけで増やせる',1130,440,RED,{a:seg(u,9.4,10),size:15})},'cool');
cap(.5,6,'指示の側の機能は、共通の通り道でお互いを呼び合う。');cap(6.3,12.5,'機能を足すのも、数を増やすのも、部品を差すだけになった。');ev(2.4,'up');ev(5,'blip');ev(8,'whoosh');ev(9,'click');

scene(14,'切り出す ＝ ネットワークスライシング',TAG5,(u,d,t)=>{bgPlant(t);line(40,520,360,520,'rgba(92,195,199,.45)',2);mini(130,520,.55);tower(300,520,190,'',{});waves([137,434],[300,330],t,TEAL,.7,2);
  const L=[[210,RED,'急ぐもの：運転支援・緊急','遅れを小さく',1.6],[350,BLUE,'大きいもの：地図・映像','たくさん運ぶ',.9],[490,GREEN,'たくさんの小さなもの：センサー','省電力で多数',.5]];
  L.forEach((l,i)=>{const a=seg(u,1+i*1.6,1.8+i*1.6),g=ease(a);line(300,330,400,l[0],l[1],3,{a});rr(400,l[0]-32,780*g,64,32,{fill:'rgba(8,16,30,.7)',stroke:l[1],lw:2.5,a,glow:l[1],blur:12});txt(l[2],430,l[0]-8,20,INK,{al:'left',w:900,a:seg(u,1.6+i*1.6,2.2+i*1.6)});txt(l[3],430,l[0]+16,15,l[1],{al:'left',w:700,a:seg(u,1.6+i*1.6,2.2+i*1.6)});
    box(960,l[0]-24,100,48,'UPF',l[1],{size:18,a:seg(u,1.8+i*1.6,2.3+i*1.6)});if(a>=1)for(let k=0;k<3;k++){const q=((u*l[4]*.35)+k/3)%1;circ(800+q*150,l[0],i===1?8:i===0?5:3,l[1],{glow:l[1],a:Math.min(q*6,1,(1-q)*6)})}});
  banner('1つの設備を、用途別の専用網に切り出す',GOLD,win(u,7.4,13.6,.3),110,24)},'road');
cap(.5,7,'分けたことで、用途ごとに仮想の専用網を切り出せるようになった。');cap(7.3,13.5,'急ぐもの、大きいもの、たくさんの小さなもの。それぞれに合った道を用意する。スライシングだ。');ev(1,'whoosh');ev(2.6,'whoosh');ev(4.2,'whoosh');ev(7.4,'ok');

scene(13,'近づける ＝ エッジ',TAG5,(u,d,t)=>{bgPlant(t);line(40,500,380,500,'rgba(92,195,199,.45)',2);mini(130,500,.55);tower(300,500,170,'基地局',{});const C_=[137,414],T_=[300,330];waves(C_,T_,t,TEAL,.6,2);
  
  const far=[C_,T_,[760,163],[930,163],[1010,163]],near=[C_,T_,[430,363],[600,363],[650,363]];path(far,1,DIM,2,{dash:[4,8]});path(near,seg(u,5.6,6.4),GREEN,2,{dash:[4,8]});box(760,130,170,66,'UPF',TEAL,{size:22});box(1010,130,200,66,'遠くのサーバー',BLUE,{size:18});box(430,330,170,66,'UPF（近く）',GREEN,{size:19,a:seg(u,5.4,6),glow:u>6});box(650,330,200,66,'エッジのサーバー',GREEN,{size:18,a:seg(u,5.6,6.2),glow:u>6});
  packet(far,seg(u,1,3),'',BLUE);packet([...far].reverse(),seg(u,3,5),'',BLUE);for(let r=0;r<3;r++){packet(near,seg(u,6.6+r*1.6,7.4+r*1.6),'',GREEN);packet([...near].reverse(),seg(u,7.4+r*1.6,8.2+r*1.6),'',GREEN)}
  txt('往復にかかる時間',900,470,18,INK,{al:'left',w:900});txt('遠い',900,512,17,DIM,{al:'left',w:700});rr(960,502,240*ease(seg(u,1,5)),20,10,{fill:BLUE,glow:BLUE,blur:8});txt('近い',900,552,17,DIM,{al:'left',w:700});rr(960,542,60*ease(seg(u,6.6,8.2)),20,10,{fill:GREEN,glow:GREEN,blur:8})},'road');
cap(.5,5.4,'運ぶ側を切り離したから、UPFは好きな場所に置ける。');cap(5.7,12.5,'基地局の近くで折り返せば、返事が速い。これをエッジと呼ぶ。');ev(1,'up');ev(5,'dn');ev(5.6,'click');ev(6.6,'blip');ev(8.2,'blip');ev(9.8,'blip');

scene(14,'',TAG5,(u,d,t)=>{endcard(u,t,'分けたから、自由になった。','4Gから5Gへ：足す・分ける・切り出す・近づける')},'bright');
cap(.8,6.5,'5Gのコアは、速さのためだけでなく、作り替えやすさのために生まれ変わった。');ev(2,'big');
