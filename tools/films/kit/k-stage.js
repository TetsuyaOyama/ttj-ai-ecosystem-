// ---------- 通信の絵の部品（kit）：舞台（担当 A）。背景・カメラ・つなぎ線・強調 ----------
(function(){
const DK='rgba(8,16,30,.95)';
// 14px を下回らない 1 行の字。入らなければ末尾を「…」で切る
function fit14(s,px,py,maxW,size,col,o={}){let z=size;const w=o.w||500,mn=o.min||14;while(z>mn&&tw(s,z,w)>maxW)z--;if(tw(s,z,w)>maxW){let n=s.length;while(n>1&&tw(s.slice(0,n)+'…',z,w)>maxW)n--;s=s.slice(0,n)+'…'}txt(s,px,py,z,col,o);return z}
// 色の文字列（#rrggbb でも rgb(...) でも）を [r,g,b] にする
function rgb(c){if(c[0]==='#')return[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)];const m=c.match(/[\d.]+/g);return[+m[0],+m[1],+m[2]]}
function rgba(c,a){const v=rgb(c);return'rgba('+v[0]+','+v[1]+','+v[2]+','+a+')'}
// ---- 世界地図ふうの点（初回だけ作って使いまわす）----
const LAND=[
 [[-168,66],[-160,70],[-140,70],[-125,70],[-95,72],[-80,70],[-62,60],[-56,52],[-66,45],[-70,42],[-76,35],[-81,30],[-80,25],[-84,30],[-90,29],[-97,26],[-97,20],[-90,21],[-87,21],[-84,15],[-80,9],[-84,10],[-92,15],[-105,20],[-110,24],[-115,30],[-118,34],[-124,40],[-124,48],[-135,58],[-150,60],[-165,60]],
 [[-80,9],[-72,12],[-62,10],[-52,5],[-50,0],[-35,-6],[-39,-15],[-48,-26],[-58,-35],[-65,-42],[-68,-52],[-72,-52],[-74,-40],[-71,-20],[-76,-14],[-81,-5],[-79,3]],
 [[-10,36],[-9,43],[-2,44],[-4,48],[2,51],[8,54],[10,58],[5,62],[14,68],[25,71],[40,68],[40,55],[30,46],[28,41],[24,37],[14,38],[8,44],[3,42],[-6,37]],
 [[-17,21],[-10,30],[-5,36],[10,37],[20,32],[32,31],[34,28],[43,12],[51,12],[40,-3],[40,-15],[35,-25],[27,-34],[18,-34],[12,-17],[9,-1],[9,4],[-8,4],[-16,12]],
 [[28,41],[36,36],[35,30],[43,12],[52,17],[58,23],[66,25],[72,21],[77,8],[80,15],[88,22],[92,22],[98,15],[100,2],[104,1],[108,12],[106,20],[112,22],[120,24],[122,31],[121,38],[127,36],[129,40],[135,44],[142,52],[156,58],[165,62],[180,66],[170,70],[140,72],[110,77],[80,73],[60,70],[40,68],[40,55],[30,46]],
 [[130,32],[135,35],[140,36],[142,40],[142,45],[140,42],[137,37],[132,34]],
 [[-5,50],[1,51],[0,55],[-3,58],[-6,56]],
 [[114,-22],[122,-18],[130,-12],[137,-12],[142,-11],[146,-19],[153,-26],[150,-37],[141,-38],[130,-32],[115,-34]],
 [[95,5],[106,-6],[120,-9],[140,-8],[140,-3],[120,0],[105,3]],
 [[-55,60],[-45,60],[-20,70],[-20,82],[-60,82],[-70,76]]
];
let DOTS=null;
function inPoly(p,lon,lat){let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>lat)!==(b[1]>lat)&&lon<(b[0]-a[0])*(lat-a[1])/(b[1]-a[1])+a[0])c=!c}return c}
function dots(){if(DOTS)return DOTS;DOTS=[];const sp=12;for(let r=0;r<56;r++){const py=64+r*sp*.9;for(let c=0;c<110;c++){const px=22+c*sp+(r%2?sp/2:0);const lon=(px-640)/3.4+10,lat=15-(py-340)/3.4;for(const p of LAND)if(inPoly(p,lon,lat)){DOTS.push([px,py,DOTS.length]);break}}}return DOTS}
function vig(a,r0){const g=x.createRadialGradient(640,360,r0||280,640,360,880);g.addColorStop(0,'rgba(2,4,10,0)');g.addColorStop(1,'rgba(2,4,10,'+a+')');x.fillStyle=g;x.fillRect(0,0,W,H)}
function vgrad(y0,y1,c0,c1,ya,yb){const g=x.createLinearGradient(0,y0,0,y1);g.addColorStop(0,c0);g.addColorStop(1,c1);x.fillStyle=g;x.fillRect(0,ya,W,yb-ya)}

const BG={
grid(t){vgrad(0,H,'#050b18','#0a1526',0,H);
 const ox=(t*12)%64,oy=(t*6)%64;x.save();x.strokeStyle='#7FA8F5';x.lineWidth=1;
 x.globalAlpha=.055;x.beginPath();for(let i=-64;i<=W+64;i+=64){x.moveTo(i+ox,0);x.lineTo(i+ox,H)}for(let j=-64;j<=H+64;j+=64){x.moveTo(0,j+oy);x.lineTo(W,j+oy)}x.stroke();
 x.globalAlpha=.11;x.beginPath();for(let i=-256;i<=W+256;i+=256){x.moveTo(i+ox,0);x.lineTo(i+ox,H)}for(let j=-256;j<=H+256;j+=256){x.moveTo(0,j+oy);x.lineTo(W,j+oy)}x.stroke();
 x.globalAlpha=.22;x.beginPath();for(let i=-256;i<=W+256;i+=256)for(let j=-256;j<=H+256;j+=256){const cx=i+ox,cy=j+oy;x.moveTo(cx-5,cy);x.lineTo(cx+5,cy);x.moveTo(cx,cy-5);x.lineTo(cx,cy+5)}x.stroke();x.restore();
 const g=x.createRadialGradient(640,330,0,640,330,520);g.addColorStop(0,'rgba(70,110,180,.07)');g.addColorStop(1,'rgba(70,110,180,0)');x.fillStyle=g;x.fillRect(0,0,W,H);vig(.72)},
night(t,o){vgrad(0,540,'#03060f','#0c1a33',0,540);
 const hg=x.createLinearGradient(0,380,0,540);hg.addColorStop(0,'rgba(92,195,199,0)');hg.addColorStop(1,'rgba(92,195,199,.08)');x.fillStyle=hg;x.fillRect(0,380,W,160);
 for(let i=0;i<80;i++){const tw_=.3+.7*Math.abs(Math.sin(t*1.1+i*1.7));circ(rnd(i)*W,rnd(i+50)*370,rnd(i+7)*1.3+.35,'#dfe8ff',{a:tw_*.7})}
 for(let L=0;L<2;L++){const far=L===0,n=far?30:22,bw=far?44:60;for(let i=0;i<n;i++){const k=i+L*100,bx=i*(far?46:62)-14+rnd(k+300)*8,bh=(far?50:40)+rnd(k+200)*(far?90:130);x.fillStyle=far?'#08111f':'#060c17';x.fillRect(bx,540-bh,bw,bh);
  if(!far)for(let c=0;c<4;c++)for(let r=0;r<6;r++){const q=rnd(k*31+c*7+r*3);if(q>.8){const bl=.5+.5*Math.sin(t*.35+q*40);x.fillStyle='rgba(239,221,154,'+(.14+.2*bl)+')';x.fillRect(bx+9+c*12,540-bh+10+r*16,6,7)}}}}
 if(o.ground===false)vgrad(540,H,'#060c17','#04070e',540,H);else{vgrad(540,H,'#05080e','#020306',540,H);line(0,540,W,540,'rgba(92,195,199,.28)',2)}},
room(t){vgrad(0,H,'#070d19','#0b1424',0,H);
 const lg=x.createLinearGradient(0,0,0,300);lg.addColorStop(0,'rgba(180,205,255,.1)');lg.addColorStop(1,'rgba(180,205,255,0)');x.fillStyle=lg;x.fillRect(0,0,W,300);
 for(const lx of[260,640,1020])rr(lx-110,26,220,7,3,{fill:'rgba(200,220,255,.16)'});
 for(let R=0;R<2;R++){const far=R===0,n=far?15:11,w=far?76:100,gap=far?84:116,top=far?330:270,bot=far?600:640,off=far?20:-6;
  for(let i=0;i<n;i++){const bx=off+i*gap,k=i+R*40;x.fillStyle=far?'#0b1424':'#0d182b';x.fillRect(bx,top,w,bot-top);x.strokeStyle='rgba(127,168,245,'+(far?.1:.16)+')';x.lineWidth=1.5;x.strokeRect(bx+.5,top+.5,w-1,bot-top-1);
   x.fillStyle='rgba(127,168,245,'+(far?.04:.06)+')';const step=far?14:17;for(let y=top+10;y<bot-8;y+=step)x.fillRect(bx+6,y,w-12,step-7);
   const m=far?10:13;for(let j=0;j<m;j++){const r1=rnd(k*17+j),r2=rnd(k*17+j+400);const col=r1>.93?RED:r1>.6?GREEN:r1>.3?TEAL:GOLD,blink=Math.sin(t*(1.1+r2*2.6)+r2*30)>.05?.9:.14;x.fillStyle=col;x.globalAlpha=blink*(far?.55:.85);const lx=bx+9+(j%3)*7,ly=top+14+Math.floor(j/3)*(far?26:32)+(j%2)*7;x.fillRect(lx,ly,3,3)}x.globalAlpha=1}
 }
 vgrad(600,H,'#0a111e','#04070d',600,H);line(0,640,W,640,'rgba(127,168,245,.18)',2);for(let i=-6;i<=22;i++)line(640+(i-8)*70,640,640+(i-8)*160,H,'rgba(127,168,245,.05)',1);
 line(0,262,W,262,'rgba(147,160,181,.14)',3);vig(.5,340)},
factory(t){vgrad(0,H,'#090e19','#10151f',0,H);
 for(const cx of[110,640,1170]){x.fillStyle='#0b111c';x.fillRect(cx-22,112,44,470);x.fillStyle='rgba(147,160,181,.06)';x.fillRect(cx-22,112,6,470)}
 x.save();x.strokeStyle='rgba(147,160,181,.2)';x.lineWidth=2.5;x.beginPath();x.moveTo(0,66);x.lineTo(W,66);x.moveTo(0,112);x.lineTo(W,112);x.stroke();x.lineWidth=1.6;x.globalAlpha=.8;x.beginPath();for(let i=0;i<=W;i+=80){x.moveTo(i,66);x.lineTo(i+40,112);x.lineTo(i+80,66)}x.stroke();x.restore();
 for(const lx of[250,640,1030]){const cg=x.createLinearGradient(0,150,0,560);cg.addColorStop(0,'rgba(239,221,154,.15)');cg.addColorStop(1,'rgba(239,221,154,0)');x.fillStyle=cg;x.beginPath();x.moveTo(lx-26,150);x.lineTo(lx+26,150);x.lineTo(lx+230,560);x.lineTo(lx-230,560);x.closePath();x.fill();line(lx,112,lx,138,'rgba(147,160,181,.4)',2);x.fillStyle='#262c38';x.beginPath();x.moveTo(lx-32,152);x.lineTo(lx-16,134);x.lineTo(lx+16,134);x.lineTo(lx+32,152);x.closePath();x.fill();circ(lx,154,6,GOLD2,{glow:GOLD2,a:.8})}
 vgrad(560,H,'#0b1019','#05070c',560,H);line(0,560,W,560,'rgba(147,160,181,.2)',2);
 x.fillStyle='#0f1624';x.fillRect(0,590,W,50);x.fillStyle='rgba(217,184,74,.3)';x.fillRect(0,590,W,2.5);x.fillStyle='rgba(0,0,0,.5)';x.fillRect(0,640,W,6);
 const off=(t*70)%48;x.save();x.strokeStyle='rgba(147,160,181,.22)';x.lineWidth=2;x.beginPath();for(let i=-2;i<W/48+2;i++){const bx=i*48+off;x.moveTo(bx,596);x.lineTo(bx+14,616);x.lineTo(bx,636)}x.stroke();x.restore();
 for(let i=0;i<4;i++){const bx=((t*70+i*380)%1680)-200;x.fillStyle='#141c2c';x.fillRect(bx,556,64,34);x.strokeStyle='rgba(217,184,74,.28)';x.lineWidth=1.5;x.strokeRect(bx+.5,556.5,63,33);x.fillStyle='rgba(217,184,74,.14)';x.fillRect(bx,566,64,5)}
 x.fillStyle='#070b13';for(let i=0;i<9;i++)x.fillRect(60+i*150,640,10,40);vig(.45,420)},
world(t){vgrad(0,H,'#040a16','#091426',0,H);
 x.save();x.strokeStyle='#7FA8F5';x.lineWidth=1;x.globalAlpha=.05;x.beginPath();for(let lat=-60;lat<=80;lat+=20){const y=340-(lat-15)*3.4;x.moveTo(0,y);x.lineTo(W,y)}for(let lon=-180;lon<=180;lon+=30){const px=640+(lon-10)*3.4;x.moveTo(px,60);x.lineTo(px,620)}x.stroke();x.restore();
 const D=dots();x.save();x.fillStyle='rgba(127,168,245,.4)';x.beginPath();for(let i=0;i<D.length;i++){const d=D[i];x.rect(d[0]-1.5,d[1]-1.5,3,3)}x.fill();
 x.fillStyle='rgba(92,195,199,.8)';for(let i=0;i<D.length;i+=1){const d=D[i],q=rnd(d[2]*3.7);if(q>.965){const a=.2+.8*Math.max(0,Math.sin(t*.9+q*60));x.globalAlpha=a*.7;x.fillRect(d[0]-2,d[1]-2,4,4)}}x.restore();vig(.6,360)},
desk(t,o){const gr=o.ground!==false;vgrad(0,gr?470:H,'#0a101d','#131b2b',0,gr?470:H);
 x.save();x.strokeStyle='rgba(255,255,255,.03)';x.lineWidth=2;x.beginPath();for(let i=0;i<=W;i+=160){x.moveTo(i,0);x.lineTo(i,gr?470:H)}x.stroke();x.restore();
 const lg=x.createRadialGradient(990,20,0,990,20,560);lg.addColorStop(0,'rgba(239,221,154,.2)');lg.addColorStop(1,'rgba(239,221,154,0)');x.fillStyle=lg;x.fillRect(0,0,W,H);
 if(gr){vgrad(470,H,'#2a2118','#100b08',470,H);x.save();x.strokeStyle='rgba(255,255,255,.04)';x.lineWidth=1.5;for(let j=500;j<H;j+=26){x.beginPath();x.moveTo(0,j+rnd(j)*6);x.lineTo(W,j+rnd(j+3)*6);x.stroke()}x.restore();
 const pg=x.createRadialGradient(900,560,0,900,560,420);pg.addColorStop(0,'rgba(239,221,154,.13)');pg.addColorStop(1,'rgba(239,221,154,0)');x.save();x.translate(0,0);x.fillStyle=pg;x.fillRect(0,470,W,250);x.restore();
 line(0,470,W,470,'rgba(217,184,74,.38)',2.5);line(0,474,W,474,'rgba(0,0,0,.4)',4)}vig(.5,400)},
paper(t){vgrad(0,H,'#0c2447','#0a1d3c',0,H);
 x.save();x.strokeStyle='#fff';x.lineWidth=1;x.globalAlpha=.045;x.beginPath();for(let i=0;i<=W;i+=16){x.moveTo(i+.5,0);x.lineTo(i+.5,H)}for(let j=0;j<=H;j+=16){x.moveTo(0,j+.5);x.lineTo(W,j+.5)}x.stroke();
 x.globalAlpha=.09;x.beginPath();for(let i=0;i<=W;i+=80){x.moveTo(i+.5,0);x.lineTo(i+.5,H)}for(let j=0;j<=H;j+=80){x.moveTo(0,j+.5);x.lineTo(W,j+.5)}x.stroke();
 x.globalAlpha=.28;x.lineWidth=2;x.strokeRect(24,24,W-48,H-48);x.globalAlpha=.14;x.lineWidth=1;x.strokeRect(34,34,W-68,H-68);
 x.globalAlpha=.3;x.lineWidth=2;x.beginPath();for(const px of[W/2,W/4,W*3/4]){x.moveTo(px,24);x.lineTo(px,40);x.moveTo(px,H-24);x.lineTo(px,H-40)}for(const py of[H/2,H/4,H*3/4]){x.moveTo(24,py);x.lineTo(40,py);x.moveTo(W-24,py);x.lineTo(W-40,py)}x.stroke();
 const bx=W-34-340,by=H-34-64;x.globalAlpha=.2;x.lineWidth=1.5;x.strokeRect(bx,by,340,64);x.beginPath();x.moveTo(bx,by+32);x.lineTo(bx+340,by+32);x.moveTo(bx+200,by);x.lineTo(bx+200,by+64);x.stroke();
 x.globalAlpha=.12;x.fillRect(bx+10,by+10,120,5);x.fillRect(bx+10,by+42,170,5);x.fillRect(bx+212,by+42,90,5);x.restore();vig(.35,480)}
};
K.bg=function(kind,t,o={}){x.save();x.globalAlpha=1;(BG[kind]||BG.grid)(t||0,o);const d=o.dim||0;if(d>0){x.fillStyle='rgba(0,0,0,'+(d*.7)+')';x.fillRect(0,0,W,H)}x.restore()};

// ---------- カメラ ----------
K.cam=function(cx,cy,z,fn){x.save();x.translate(W/2,H/2);x.scale(z,z);x.translate(-cx,-cy);fn();x.restore()};
K.camTo=function(k,A,B,fn){const e=ease(k);K.cam(A[0]+(B[0]-A[0])*e,A[1]+(B[1]-A[1])*e,A[2]+(B[2]-A[2])*e,fn)};

// ---------- 光のあて方 ----------
K.spot=function(px,py,r,a=.7){x.save();const g=x.createRadialGradient(px,py,r*.75,px,py,r*1.35);g.addColorStop(0,'rgba(2,5,12,0)');g.addColorStop(1,'rgba(2,5,12,'+a+')');x.fillStyle=g;x.fillRect(0,0,W,H);x.restore()};

// ---------- 領域・札・線 ----------
K.zone=function(px,py,w,h,label,col,o={}){x.save();x.globalAlpha*=(o.a??1);col=col||TEAL;
 rr(px,py,w,h,18,{fill:o.fill||rgba(col,.055)});rr(px,py,w,h,18,{stroke:rgba(col,.85),lw:2,dash:[9,8]});
 if(label){const sz=16,mw=Math.max(60,Math.min(w-56,o.tabW||360)),tww=Math.min(tw(label,sz,700),mw),z=tww+24;rr(px+16,py-14,z,28,9,{fill:'rgba(6,12,24,.96)',stroke:col,lw:2});fit14(label,px+28,py+1,mw,sz,col,{w:700,al:'left'})}
 x.restore()};
K.callout=function(px,py,tx,ty,text,col,o={}){x.save();col=col||GOLD;const a=o.a??1;x.globalAlpha*=a;
 const ang=Math.atan2(ty-py,tx-px);line(px+Math.cos(ang)*8,py+Math.sin(ang)*8,tx,ty,rgba(col,.85),2);
 circ(px,py,8,col,{stroke:1,lw:2,a:.6});circ(px,py,4.2,col,{glow:col,blur:14});
 pill(text,tx,ty,col,{size:o.size||18});x.restore()};
function head(pts,col,lw,a){const n=pts.length,p=pts[n-1];let q=pts[n-2],i=n-2;while(i>0&&Math.hypot(p[0]-q[0],p[1]-q[1])<.5){i--;q=pts[i]}const an=Math.atan2(p[1]-q[1],p[0]-q[0]),h=lw*3.6+6;x.save();x.globalAlpha*=a;x.fillStyle=col;x.shadowColor=col;x.shadowBlur=10;x.beginPath();x.moveTo(p[0]+Math.cos(an)*lw*.6,p[1]+Math.sin(an)*lw*.6);x.lineTo(p[0]-Math.cos(an-.5)*h,p[1]-Math.sin(an-.5)*h);x.lineTo(p[0]-Math.cos(an+.5)*h,p[1]-Math.sin(an+.5)*h);x.closePath();x.fill();x.restore()}
K.link=function(pts,col,o={}){const k=o.k??1;if(k<=0||pts.length<2)return;col=col||BLUE;const lw=o.lw||3,a=o.a??1;
 const dots=()=>{if(o.dots&&k>=1)K.flowDots(pts,o.t||0,col,{n:typeof o.dots==='number'?o.dots:5,a,speed:o.speed,r:o.r})};
 if(o.dim){path(pts,k,col,lw*.8,{a:a*.5,dash:[3,9]});dots();return}
 path(pts,k,col,lw*4.5,{a:a*.12});
 if(o.flow!==undefined)path(pts,k,col,lw,{a,glow:col,blur:10,dash:[12,8],off:-o.flow*60});else path(pts,k,col,lw,{a,glow:col,blur:10});
 if(o.arrow&&k>.88){const e=k>=1?pts:pts.slice(0,pts.length);let P;if(k>=1)P=pts;else{const q=along(pts,k);P=[along(pts,Math.max(0,k-.02)),q]}head(P,col,lw,a*seg(k,.88,1))}
 dots()};
K.flowDots=function(pts,t,col,o={}){if(pts.length<2)return;const n=o.n||5,sp=o.speed??.3,r=o.r||5,a=o.a??1;col=col||TEAL;
 for(let i=0;i<n;i++){let p=(t*sp+i/n)%1;if(p<0)p+=1;if(o.rev)p=1-p;const e=Math.min(seg(p,0,.06),1-seg(p,.94,1)),q=along(pts,p);
  circ(q[0],q[1],r*1.9,col,{a:a*e*.18});circ(q[0],q[1],r,col,{glow:col,blur:16,a:a*e});circ(q[0],q[1],r*.45,'#fff',{a:a*e})}};

// ---------- 強調 ----------
K.rings=function(px,py,t,col,o={}){const n=o.n||3,mx=o.max||90,a=o.a??1;col=col||TEAL;x.save();if(o.clip){x.beginPath();x.rect(0,0,W,H);x.rect(o.clip[0],o.clip[1],o.clip[2],o.clip[3]);x.clip('evenodd')}
 for(let i=0;i<n;i++){let p=(t*.5+i/n)%1;if(p<0)p+=1;const r=8+p*(mx-8);x.save();x.globalAlpha*=a*Math.pow(1-p,1.3)*.9*Math.min(1,p*8);x.strokeStyle=col;x.lineWidth=2.5;x.shadowColor=col;x.shadowBlur=10;x.beginPath();x.arc(px,py,r,0,7);x.stroke();x.restore()}
 x.restore();if(o.dot)circ(px,py,4,col,{glow:col,a})};
K.burst=function(px,py,k,col,o={}){if(k<=0||k>=1)return;col=col||GOLD;const n=o.n||12,r0=o.r0||14,R=o.r||46,e=out(k),rot=o.rot||0;
 x.save();x.globalAlpha*=(o.a??1)*(1-seg(k,.55,1));x.strokeStyle=col;x.lineCap='round';x.shadowColor=col;x.shadowBlur=12;
 for(let i=0;i<n;i++){const an=rot+i/n*Math.PI*2,L=i%2?.65:1,head=r0+R*L*e,tail=r0+R*L*e*k*k;x.lineWidth=(i%2?2.4:3.4)*(1-k*.5);x.beginPath();x.moveTo(px+Math.cos(an)*tail,py+Math.sin(an)*tail);x.lineTo(px+Math.cos(an)*head,py+Math.sin(an)*head);x.stroke()}
 x.restore()};
K.stamp=function(text,px,py,col,k,o={}){if(k<=0)return;col=col||RED;const size=o.size||34,kk=seg(k,0,.55),sc=1+1.3*Math.pow(1-kk,2.2),rot=(o.rot??-.12)+.25*(1-kk),sq=k>.55?1-.05*Math.sin(Math.PI*seg(k,.55,.85))*(1-seg(k,.85,1)):1;
 const w=tw(text,size,900)+54,h=size*1.55;x.save();x.globalAlpha*=(o.a??1)*seg(k,0,.2)*(1-clamp(o.fade||0));x.translate(px,py);x.rotate(rot);x.scale(sc*sq,sc*sq);
 rr(-w/2,-h/2,w,h,12,{fill:'rgba(8,16,30,.72)',stroke:col,lw:4,glow:col,blur:16});rr(-w/2+7,-h/2+7,w-14,h-14,7,{stroke:col,lw:2,a:.75});
 txt(text,0,2,size,col,{w:900,glow:col,blur:10});x.restore();
 if(kk>=1)K.burst(px,py,seg(k,.55,1),col,{r0:Math.max(w,h)*.5+4,r:26,n:14,a:.7*(1-clamp(o.fade||0))})};
K.cross=function(px,py,s,col,a=1){x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=s*.22;x.lineCap='round';x.shadowColor=col;x.shadowBlur=14;x.beginPath();x.moveTo(px-s*.4,py-s*.4);x.lineTo(px+s*.4,py+s*.4);x.moveTo(px+s*.4,py-s*.4);x.lineTo(px-s*.4,py+s*.4);x.stroke();x.restore()};
K.pin=function(px,py,col,label,o={}){col=col||RED;const s=o.s||1;let a=o.a??1,dy=0,sh=1;
 if(o.bounce!==undefined){const b=o.bounce;a*=seg(b,0,.12);if(b<.55){const f=b/.55;dy=-170*(1-f*f)}else{const q=seg(b,.55,1);dy=-28*Math.sin(Math.PI*q)*(1-q*.7)}sh=.45+.55*(1-clamp(-dy/170))}
 x.save();x.globalAlpha*=a;x.translate(px,py);x.scale(s,s);
 x.save();x.translate(0,0);x.scale(sh,sh);x.fillStyle=rgba(col,.35);x.beginPath();x.ellipse(0,0,13,4.5,0,0,7);x.fill();x.restore();
 x.translate(0,dy);x.lineJoin='round';x.beginPath();x.moveTo(0,0);x.bezierCurveTo(-5,-14,-17,-24,-17,-39);x.arc(0,-39,17,Math.PI,0);x.bezierCurveTo(17,-24,5,-14,0,0);x.closePath();
 x.fillStyle=DK;x.fill();x.strokeStyle=col;x.lineWidth=3;x.shadowColor=col;x.shadowBlur=12;x.stroke();x.shadowBlur=0;
 x.fillStyle=col;x.beginPath();x.arc(0,-39,6.5,0,7);x.fill();x.restore();
 if(label)fit14(label,px,py+22*s,Math.max(120,170*s),17,INK,{w:700,a:a})};
K.badge=function(n,px,py,col,o={}){const r=o.r||18,s=String(n);x.save();x.globalAlpha*=(o.a??1);col=col||GOLD;
 circ(px,py,r,o.fill?col:DK,{glow:col,blur:12});circ(px,py,r,col,{stroke:1,lw:2.5});
 txt(s,px,py+1,Math.max(14,r*(s.length>1?.95:1.15)),o.fill?'#08101e':col,{w:900});x.restore()};
K.lower=function(text,sub,a,o={}){if(a<=0)return;const col=o.col||GOLD,maxW=o.maxW||680,sz=26;const w1=Math.min(tw(text,sz,900),maxW),w2=sub?Math.min(tw(sub,16,500),maxW):0,w=Math.max(w1,w2)+54,h=sub?78:56,px=40-(1-clamp(a))*26,py=H-48-h;
 x.save();x.globalAlpha*=clamp(a);rr(px,py,w,h,12,{fill:'rgba(6,12,24,.9)'});rr(px,py+8,5,h-16,2.5,{fill:col,glow:col,blur:10});
 fit14(text,px+24,sub?py+27:py+h/2+1,maxW,sz,INK,{w:900,al:'left'});if(sub)fit14(sub,px+24,py+54,maxW,16,DIM,{w:500,al:'left'});x.restore()};
})();
