import os
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'out')
import sys, base64, io
from playwright.sync_api import sync_playwright
from PIL import Image
slug=sys.argv[1]; pts=[float(a) for a in sys.argv[2:]]; TAG='x' if pts else ''   # 秒を指定したときは <slug>_x0.jpg …（全場面の画像を上書きしない）
with sync_playwright() as p:
    b=p.chromium.launch(args=["--autoplay-policy=no-user-gesture-required"]); pg=b.new_page(viewport={"width":1280,"height":900}); errs=[]
    pg.on("pageerror",lambda e: errs.append(str(e))); pg.on("console",lambda m: errs.append(m.text) if m.type=="error" else None)
    pg.goto("file://"+OUT+"/%s.html"%slug); pg.wait_for_timeout(400)
    sc=pg.evaluate("SCENES"); dur=pg.evaluate("DUR")
    if not pts:
        for s in sc: pts+= [s[0]+(s[1]-s[0])*.8]
    ims=[]
    for t in pts:
        d=pg.evaluate("(t)=>{render(t);return document.getElementById('c').toDataURL('image/jpeg',0.9)}",t)
        ims.append(Image.open(io.BytesIO(base64.b64decode(d.split(",")[1]))).resize((640,360)))
    for k in range(0,len(ims),6):
        part=ims[k:k+6]; sh=Image.new('RGB',(1280,360*((len(part)+1)//2)))
        for i,im in enumerate(part): sh.paste(im,((i%2)*640,(i//2)*360))
        sh.save(OUT+'/%s_%s%d.jpg'%(slug,TAG,k//6),quality=84)
    # play test with audio at each scene start
    for s in sc:
        pg.evaluate("(t)=>{const b=document.getElementById('bar');b.value=t;b.dispatchEvent(new Event('input'))}",max(0,s[0]-.3)); pg.click("#pp"); pg.wait_for_timeout(700); pg.click("#pp")
    print("dur",dur,"scenes",len(sc),"sheets",(len(ims)+5)//6,"caps",pg.evaluate("CAP.length"),"errors",errs[:4]); b.close()
