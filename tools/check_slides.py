import asyncio,sys,json
from playwright.async_api import async_playwright
W,H=int(sys.argv[1]) if len(sys.argv)>1 else 1920,int(sys.argv[2]) if len(sys.argv)>2 else 1080
only=sys.argv[3].split(',') if len(sys.argv)>3 else None
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--allow-file-access-from-files'])
        pg=await b.new_page(viewport={'width':W,'height':H})
        errs=[]; pg.on('pageerror',lambda e: errs.append(str(e))); pg.on('console',lambda m: errs.append('console '+m.text) if m.type=='error' else None)
        await pg.goto('file:///home/claude/arcade-quest/'+(__import__('os').environ.get('AQ_PAGE','index.html'))+'#s=title'); await pg.wait_for_timeout(800)
        n=await pg.evaluate('AQ_SLIDES.length'); print('slides',n,'errors at load',errs[:5])
        rep=[]
        for i in range(n):
            sid=await pg.evaluate(f'AQ_SLIDES[{i}].id')
            if only and sid not in only and str(i) not in only: continue
            errs.clear()
            await pg.evaluate(f'AQ_App.go({i})'); await pg.wait_for_timeout(120)
            ov=await pg.evaluate('''()=>{const s=document.querySelector('#slideHost .slide'); if(!s) return ['NO SLIDE']; const r=s.getBoundingClientRect(); const bad=[];
              s.querySelectorAll('*').forEach(e=>{ if(e.closest('[hidden]')||e.closest('.code-drawer')||e.closest('.hidden-ans')) return; const b=e.getBoundingClientRect(); if(b.width===0||b.height===0) return;
                 const st=getComputedStyle(e); if(st.visibility==='hidden') return;
                 let p=e.parentElement, clipped=false; while(p && p!==s){ const ps=getComputedStyle(p); if(/(auto|scroll|hidden)/.test(ps.overflow+ps.overflowY)){clipped=true;break;} p=p.parentElement; }
                 if(!clipped && (b.bottom>r.bottom+3 || b.right>r.right+3)) bad.push((e.className||e.tagName)+':'+Math.round(b.bottom-r.bottom)+'/'+Math.round(b.right-r.right)); });
              return bad.slice(0,4); }''')
            if ov or errs: rep.append((i,sid,ov,errs[:2]))
            if not only or True: await pg.screenshot(path=f'/tmp/shots/{i:03d}_{sid}.png')
        for r in rep: print(r)
        print('checked; issues:',len(rep))
        await b.close()
asyncio.run(main())
