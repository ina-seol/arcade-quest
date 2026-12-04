import json,base64,glob
from PIL import Image
PAL=['#00000000','#ffffff','#ff2121','#ff93c4','#ff8135','#fff609','#249ca3','#78dc52','#003fad','#87f2ff','#8e2ec4','#a4839f','#5c406c','#e5cdc4','#91463d','#000000']
def decode(b64):
    b=base64.b64decode(b64)
    assert b[0]==0x87
    w=b[2]|b[3]<<8; h=b[4]|b[5]<<8
    bh=((h*4+31)>>5)<<2
    px=[[0]*w for _ in range(h)]
    for x in range(w):
        for y in range(h):
            byte=b[8+x*bh+(y>>1)]
            px[y][x]=(byte>>4) if y&1 else byte&15
    return w,h,px
def load_all():
    out={}
    for f in glob.glob('/home/claude/mc/proj/pxt_modules/device/*.jres'):
        j=json.load(open(f)); ns=j.get('*',{}).get('namespace','')
        for k,v in j.items():
            if k=='*' or not isinstance(v,dict) and not isinstance(v,str): continue
            data=v['data'] if isinstance(v,dict) else v
            mt=(v.get('mimeType') if isinstance(v,dict) else None) or j['*'].get('mimeType')
            if mt!='image/x-mkcd-f4': continue
            try: out[(ns+'.'+k)]=decode(data)
            except Exception as e: pass
    return out
def to_img(px,scale=4):
    h=len(px); w=len(px[0]); im=Image.new('RGBA',(w*scale,h*scale))
    for y in range(h):
        for x in range(w):
            c=PAL[px[y][x]]
            if px[y][x]: im.paste(tuple(int(c[i:i+2],16) for i in (1,3,5))+(255,),(x*scale,y*scale,(x+1)*scale,(y+1)*scale))
    return im
if __name__=='__main__':
    import sys
    a=load_all(); print(len(a))
    names=sys.argv[1:]
    sheet=Image.new('RGBA',(len(names)*80,80),(40,40,60,255))
    for i,n in enumerate(names):
        w,h,px=a[n]; print(n,w,h); sheet.paste(to_img(px,4 if max(w,h)<=16 else 2),(i*80+4,4))
    sheet.save('/tmp/sheet.png')
