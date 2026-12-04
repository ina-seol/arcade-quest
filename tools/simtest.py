#!/usr/bin/env python3
"""Runtime test: compile MakeCode source (+ optional test code appended), run it in the
real pxt-arcade simulator (headless Chromium), drive keys, collect console.log + screenshots."""
import sys,asyncio,json,subprocess,os,shutil
from playwright.async_api import async_playwright
import os
PROJ=os.environ.get('AQ_PROJ','/home/claude/mc/proj'); PXT='node /home/claude/mc/node_modules/pxt-arcade/node_modules/pxt-core/built/pxt.js'
def build(src):
    open(PROJ+'/main.ts','w').write(src)
    r=subprocess.run(PXT+' build',shell=True,cwd=PROJ,capture_output=True,text=True)
    errs=[l for l in (r.stdout+r.stderr).splitlines() if 'error' in l.lower()]
    if errs: raise SystemExit('BUILD ERR '+str(errs))
    return open(PROJ+'/built/debug/binary.js').read()
async def run(code, steps, shotprefix):
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--allow-file-access-from-files'])
        pg=await b.new_page(viewport={'width':520,'height':400})
        errs=[]
        pg.on('pageerror',lambda e: errs.append('PAGEERR '+str(e)))
        logs=[]
        pg.on('console',lambda m: logs.append(m.text))
        await pg.goto('file:///home/claude/simh/sim.html')
        await pg.evaluate('c=>runCode(c)',code)
        await pg.wait_for_timeout(1200); await pg.click('#game-screen')
        for k in steps:
            if k.startswith('wait'): await pg.wait_for_timeout(int(k[4:]))
            elif k.startswith('shot'): await pg.locator('#game-screen').screenshot(path=f'{shotprefix}{k[4:]}.png')
            elif k.startswith('hold'):
                key,ms=k[4:].split(':'); await pg.keyboard.down(key); await pg.wait_for_timeout(int(ms)); await pg.keyboard.up(key)
            else: await pg.keyboard.press(k)
        serial='\n'.join(l for l in logs if 'T ' in l)
        await b.close()
        return serial,errs
def test(src, steps, shotprefix, test_code=''):
    code=build(src+'\n'+test_code)
    return asyncio.run(run(code,steps,shotprefix))
if __name__=='__main__':
    src=open(sys.argv[1]).read(); tc=open(sys.argv[2]).read() if sys.argv[2]!='-' else ''
    s,e=test(src,sys.argv[4:],sys.argv[3],tc); print(s); print(e)
