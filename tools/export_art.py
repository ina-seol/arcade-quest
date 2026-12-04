import re,json,sys
from PIL import Image
src=open('/home/claude/arcade-quest/js/pixelart.js').read()
pal=json.loads(re.search(r"AQ_PALETTE = (\[.*?\]);",src,re.S).group(1).replace("'",'"'))
body=re.search(r"AQ_ART = \{(.*?)\n\};",src,re.S).group(1)
art={}
for m in re.finditer(r"(\w+): \[(.*?)\]",body,re.S):
    rows=re.findall(r"'([^']*)'",m.group(2)); art[m.group(1)]=rows
bad=[(k,i,len(r)) for k,v in art.items() for i,r in enumerate(v) if len(r)!=16]+[(k,'rows',len(v)) for k,v in art.items() if len(v)!=16]
print('bad',bad)
def img(rows,s):
    im=Image.new('RGBA',(16*s,16*s))
    for y,r in enumerate(rows):
        for x,ch in enumerate(r):
            if ch in '.0': continue
            c=pal[int(ch,16)]; im.paste(tuple(int(c[i:i+2],16) for i in (1,3,5))+(255,),(x*s,y*s,x*s+s,y*s+s))
    return im
import os
out=sys.argv[1] if len(sys.argv)>1 else None
names=list(art)
sheet=Image.new('RGBA',(8*72,((len(names)+7)//8)*72),(23,24,46,255))
for i,n in enumerate(names):
    im=img(art[n],4); sheet.alpha_composite(im,((i%8)*72+4,(i//8)*72+4))
    if out: img(art[n],1).save(f'{out}/{n}.png'); img(art[n],8).save(f'{out}/{n}@8x.png')
sheet.save('/tmp/art.png'); print(names)
json.dump(art,open('/tmp/art.json','w'))
