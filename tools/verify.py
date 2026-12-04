#!/usr/bin/env python3
"""Compile each MakeCode .ts with real pxt-arcade 4.2.1 and decompile to Blocks.
usage: verify.py out.json file1.ts file2.ts ..."""
import sys,os,shutil,subprocess,json,re
PROJ='/home/claude/mc/proj'; PXT='node /home/claude/mc/node_modules/pxt-arcade/node_modules/pxt-core/built/pxt.js'
res={}
for f in sys.argv[2:]:
    shutil.copy(f,PROJ+'/main.ts')
    if os.path.exists(PROJ+'/built/main.blocks'): os.remove(PROJ+'/built/main.blocks')
    p=subprocess.run(PXT+' build',shell=True,cwd=PROJ,capture_output=True,text=True,env={**os.environ,'PXT_DECOMPILE':'1'})
    errs=[l for l in (p.stdout+p.stderr).splitlines() if 'error' in l.lower()]
    blocks=open(PROJ+'/built/main.blocks').read() if os.path.exists(PROJ+'/built/main.blocks') else 'FAIL'
    gray=len(re.findall(r'type="typescript_(statement|expression)"',blocks))
    types=sorted(set(re.findall(r'<block[^>]*type="([^"]+)"',blocks)))
    ok=not errs and not blocks.startswith('FAIL')
    if ok:
        out=os.path.join(os.path.dirname(os.path.abspath(__file__)),'verification','blocks',os.path.relpath(f[:-3]+'.blocks.xml'))
        os.makedirs(os.path.dirname(out),exist_ok=True); open(out,'w').write(blocks)
    res[os.path.basename(f)]={'compile':'OK' if not errs else 'ERROR','errors':errs,'decompile':'OK' if not blocks.startswith('FAIL') else blocks[:300],'grayBlocks':gray,'blockTypes':types}
    print(('PASS ' if ok else 'FAIL ')+f, 'gray=%d'%gray, errs[:3])
old=json.load(open(sys.argv[1])) if os.path.exists(sys.argv[1]) else {}
old.update(res); json.dump(old,open(sys.argv[1],'w'),indent=1,ensure_ascii=False)
