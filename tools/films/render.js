const DUR=_T;window.DUR=DUR;CH.sort((a,b)=>a[0]-b[0]);
function render(t){x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.fillStyle='#000';x.fillRect(0,0,W,H);
  const s=SC.find(s=>t>=s[0]&&t<s[1])||SC[SC.length-1],u=t-s[0],d=s[1]-s[0];x.save();s[2](u,d,t);x.restore();
  if(s[4])txt(s[4][0],W-56,40,14,s[4][1],{al:'right',w:700,a:.75});
  const DOM=window.DOMUI;if(DOM){DOM.h.textContent=s[3]||' ';const c=CAP.find(c=>t>=c[0]&&t<c[1]),v=c?c[2]:'';if(DOM.c.textContent!==v)DOM.c.textContent=v}
  if(window.FSCAP){const c=CAP.find(c=>t>=c[0]&&t<c[1]);if(c){const al=win(t,c[0],c[1],.3);let size=30;while(tw(c[2],size,700)>1120&&size>18)size--;const w=tw(c[2],size,700)+64;rr(640-w/2,648,w,58,16,{fill:'rgba(3,7,14,.84)',a:al});txt(c[2],640,678,size,INK,{w:700,a:al})}}
  const f=1-fade(u,d);if(f>0){x.fillStyle=`rgba(0,0,0,${f})`;x.fillRect(0,0,W,H)}}
window.render=render;window.SCENES=SC.map(s=>[s[0],s[1]]);
