const PROF=[[230,120],[300,112],[560,58],[700,70],[900,122],[1030,140]];
function rad(px){for(let i=0;i<PROF.length-1;i++)if(px<=PROF[i+1][0]){const f=(px-PROF[i][0])/(PROF[i+1][0]-PROF[i][0]);return PROF[i][1]+(PROF[i+1][1]-PROF[i][1])*f}return 140}
function heat(px,fire){if(px<300)return'#5fb0ff';if(px<560)return mix('#5fb0ff','#ffb347',(px-300)/260);if(px<700)return fire?mix('#ffb347','#fff3c4',(px-560)/140):'#ffb347';return fire?mix('#fff3c4','#ff7a3c',(px-700)/330):'#ffb347'}
function gt(t,o={}){const hl=o.hl||'',A=k=>!hl||hl===k||hl==='all'?1:.38,spin=o.spin??1,fire=o.fire??1;
  // casing
  for(const s of[-1,1]){x.save();x.strokeStyle='rgba(200,214,235,.85)';x.lineWidth=3;x.beginPath();PROF.forEach((p,i)=>{const yy=CY+s*p[1];i?x.lineTo(p[0],yy):x.moveTo(p[0],yy)});x.stroke();x.restore()}
  // particles
  const n=o.n||90;for(let i=0;i<n;i++){const p=((t*.22*(o.flow??1))+rnd(i))%1,px=230+p*800,r=rad(px),yy=CY+(rnd(i+7)*2-1)*r*.86;if(Math.abs(yy-CY)<12)continue;const sec=px<560?'comp':px<700?'comb':'turb';circ(px,yy,px>560&&fire?4:3,heat(px,fire),{a:.85*A(sec),glow:px>560&&fire?'#ff9a3c':null,blur:8})}
  // blades
  const rows=(a,b,k)=>{for(let i=0;i<k;i++){const px=a+(b-a)*(i+.5)/k,r=rad(px)-4,rot=i%2===0;for(const s of[-1,1])line(px,CY+s*12,px,CY+s*r,rot?GOLD:'#6c7a92',rot?4:3,{a:(rot?.55+.45*Math.abs(Math.sin(t*14*spin+i)):.7)*A(a<560?'comp':'turb')})}};rows(310,555,12);rows(710,895,6);
  // combustor cans
  for(const s of[-1,1]){x.save();x.globalAlpha=A('comb');x.translate(630,CY+s*92);x.rotate(s*-.22);rr(-62,-24,124,48,22,{fill:'rgba(8,16,30,.95)',stroke:RED,lw:3,glow:hl==='comb'?RED:null});if(fire){const fl=.7+.3*Math.sin(t*20+s);const g=x.createLinearGradient(-40,0,50,0);g.addColorStop(0,'rgba(255,243,196,.95)');g.addColorStop(1,'rgba(255,122,60,0)');x.fillStyle=g;x.beginPath();x.ellipse(0,0,46*fl,13,0,0,7);x.fill()}x.restore()}
  // shaft + generator
  line(210,CY,900,CY,'#8793a8',14);for(let i=0;i<24;i++){const px=214+((i*30+t*120*spin)%690);line(px,CY-6,px+8,CY+6,'#3c4658',3)}
  rr(70,CY-64,140,128,12,{fill:'rgba(8,16,30,.95)',stroke:GREEN,lw:3,a:A('gen'),glow:hl==='gen'?GREEN:null});for(let i=0;i<5;i++)line(90+i*25,CY-44,90+i*25,CY+44,'rgba(143,211,166,.45)',3,{a:A('gen')});
  const L=[['発電機',140,'gen',GREEN],['圧縮機',430,'comp',BLUE],['燃焼器',630,'comb',RED],['タービン',800,'turb',GOLD]];L.forEach(l=>txt(l[0],l[1],CY+178,22,hl===l[2]||hl==='all'?l[3]:DIM,{w:900,a:o.labels===false?0:1}));
  if(o.arrows!==false){arrow(150,CY-150,250,CY-110,'#5fb0ff',{a:.9});txt('空気',140,CY-168,18,'#5fb0ff',{w:700});arrow(1040,CY,1120,CY,'#ff9a3c',{a:.9});txt('排気',1160,CY,18,'#ff9a3c',{w:700})}}
function gauge(px,py,label,val,col,a=1){rr(px,py,230,76,12,{fill:'rgba(6,12,24,.94)',stroke:col,lw:2.5,a,glow:col,blur:10});txt(label,px+18,py+24,16,DIM,{al:'left',w:700,a});txt(val,px+212,py+50,28,col,{al:'right',w:900,a})}
function ebar(parts,a,y=610){let px=240;rr(240,y-18,800,36,10,{fill:'#141d2c',a});parts.forEach(p=>{const w=800*p[1]/100;rr(px,y-18,w,36,6,{fill:p[2],a:a*.92,glow:p[2],blur:10});if(w>120)txt(p[0]+' '+Math.round(p[1])+'%',px+w/2,y+1,17,'#10151f',{w:900,a});px+=w});txt('燃料の熱',228,y+1,17,DIM,{al:'right',w:700,a})}
