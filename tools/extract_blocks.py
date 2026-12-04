import re,glob,json,sys
out={}
for f in glob.glob('/home/claude/mc/proj/pxt_modules/*/*.ts'):
    s=open(f).read()
    ns_stack=None
    # find annotation groups: consecutive //% lines followed by a declaration
    for m in re.finditer(r'((?:[ \t]*//%[^\n]*\n)+)[ \t]*(?:export\s+)?(?:declare\s+)?(?:function|class|enum|interface)?\s*([A-Za-z_][\w]*)?', s):
        ann=m.group(1)
        bid=re.search(r'blockId\s*=\s*"?([\w\-]+)"?',ann)
        blk=re.search(r'block="((?:[^"\\]|\\.)*)"',ann)
        if bid:
            out[bid.group(1)]={'block':blk.group(1) if blk else None,'file':f.split('pxt_modules/')[1],'name':m.group(2)}
json.dump(out,open('/home/claude/tools/blocks.json','w'),indent=1,ensure_ascii=False)
print(len(out))
for k in sys.argv[1:]: print(k,out.get(k))
