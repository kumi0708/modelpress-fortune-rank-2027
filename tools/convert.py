#!/usr/bin/env python3
"""Read a local copy of the publisher's HTML and revalidate only the ranking triples."""
import re, html, json, hashlib, sys
from pathlib import Path
signs='牡羊座 牡牛座 双子座 蟹座 獅子座 乙女座 天秤座 蠍座 射手座 山羊座 水瓶座 魚座'.split()
animals=list('子丑寅卯辰巳午未申酉戌亥'); blood=['A','B','O','AB']
raw=Path(sys.argv[1]).read_bytes(); h=html.unescape(raw.decode())
pattern=r'(?<!\d)(\d{1,3})位\s*('+'|'.join(signs)+r')×([子丑寅卯辰巳午未申酉戌亥])年×(AB|A|B|O)型'
rows=re.findall(pattern,h)
assert len(rows)==576 and {int(x[0]) for x in rows}==set(range(1,577))
matrix=[[[0]*4 for _ in animals] for _ in signs]
for r,s,a,b in rows:
    ix,j,k=signs.index(s),animals.index(a),blood.index(b)
    assert matrix[ix][j][k]==0, 'duplicate combination'
    matrix[ix][j][k]=int(r)
assert all(all(all(q for q in v) for v in w) for w in matrix)
data={'year':2027,'source':'https://mdpr.jp/column/detail/4902668','sourcePost':'https://x.com/modelpress/status/2138651414897332633','published':'2027-01-01T00:00:00+09:00','checked':'2027-01-01','sha256':hashlib.sha256(raw).hexdigest(),'dimensions':{'sign':signs,'animal':animals,'blood':blood},'ranks':matrix}
print(json.dumps(data,ensure_ascii=False,separators=(',',':')))
