import time, sys
from pathlib import Path
from playwright.sync_api import sync_playwright
IDX = Path('/home/claude/site-work/v46/out-v50/index.html')
with sync_playwright() as pw:
    b = pw.chromium.launch(); p = b.new_page(viewport={'width': 393, 'height': 745})
    p.route('**/*', lambda r: r.continue_() if r.request.url.startswith(('file:', 'data:', 'blob:')) else r.abort())
    p.goto('file://' + str(IDX), wait_until='load', timeout=180000); time.sleep(4)
    p.click('#sn-menu-btn'); time.sleep(1)
    D = "(()=>{const a=document.activeElement;return (a.dataset&&a.dataset.room)||a.id||a.tagName+'.'+a.className+' in='+document.getElementById('sn-overlay').contains(a)})()"
    for i in range(18):
        p.keyboard.press('Tab'); print(i, p.evaluate(D))
    for i in range(3):
        p.keyboard.press('Shift+Tab'); print('s', i, p.evaluate(D))
    b.close()
