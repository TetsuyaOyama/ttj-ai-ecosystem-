import re
from pathlib import Path
p = Path('/home/claude/site-work/v46/patches/v49_answers.py'); out=[]
for l in p.read_text(encoding='utf-8').split('\n'):
    if l.startswith('    (') and l.rstrip().endswith('False),'):
        l = re.sub(r'(?<=[0-9%]) (?=[぀-ヿ一-鿿])', '', l)
        l = re.sub(r'(?<=[一-鿿]) (?=[0-9])', '', l)
        l = re.sub(r'(?<=[぀-ヿ]) (?=[0-9])', '', l)
        l = l.replace('は 年', 'は年')
    out.append(l)
p.write_text('\n'.join(out), encoding='utf-8')
