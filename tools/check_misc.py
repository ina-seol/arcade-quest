import asyncio,os,re
from playwright.async_api import async_playwright
R='/home/claude/arcade-quest/'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--allow-file-access-from-files'])
        pg=await b.new_page(viewport={'width':1920,'height':1080})
        errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)))
        await pg.goto('file://'+R+'index.html#s=s11'); await pg.wait_for_timeout(700)
        # links to resources exist?
        hrefs=await pg.evaluate('''()=>{const s=new Set(); document.querySelectorAll('a[href^="resources/"]').forEach(a=>s.add(a.getAttribute('href'))); return [...s]}''')
        # include resources overlay + all slides
        allh=set(hrefs)
        n=await pg.evaluate('AQ_SLIDES.length')
        for i in range(n):
            await pg.evaluate(f'AQ_App.go({i})')
            for h in await pg.evaluate('''()=>[...document.querySelectorAll('#slideHost a[href^="resources/"], #slideHost a[href^="games/"]')].map(a=>a.getAttribute('href').split('?')[0])'''): allh.add(h)
        missing=[h for h in allh if not os.path.exists(R+h)]
        print('resource links',len(allh),'missing',missing)
        await pg.evaluate('AQ_App.go(11)'); await pg.wait_for_timeout(200)
        await pg.click('[data-show-code]'); await pg.wait_for_timeout(200); await pg.screenshot(path='/tmp/m_drawer.png')
        await pg.click('.code-drawer [data-show-code]')
        await pg.click('text=🐞 자주 하는 실수'); await pg.wait_for_timeout(150); await pg.screenshot(path='/tmp/m_err.png')
        await pg.keyboard.press('t'); await pg.wait_for_timeout(200); await pg.screenshot(path='/tmp/o_toc.png'); await pg.keyboard.press('Escape')
        await pg.keyboard.press('c'); await pg.wait_for_timeout(200); await pg.fill('#cbSearch','발사'); await pg.wait_for_timeout(200); await pg.screenshot(path='/tmp/o_cb.png'); await pg.keyboard.press('Escape')
        await pg.keyboard.press('q'); await pg.wait_for_timeout(200); await pg.click('#quizBody .quiz-opt[data-i="1"]'); await pg.wait_for_timeout(100); await pg.screenshot(path='/tmp/o_quiz.png'); await pg.keyboard.press('Escape')
        await pg.click('#hud [data-open="res"]'); await pg.wait_for_timeout(200); await pg.screenshot(path='/tmp/o_res.png'); await pg.keyboard.press('Escape')
        # template tab + blocks fullcode
        sid=await pg.evaluate("AQ_SLIDES.findIndex(s=>s.id==='l7tpl2')"); await pg.evaluate(f'AQ_App.go({sid})'); await pg.click('[data-tpl-tab="5"]'); await pg.wait_for_timeout(200); await pg.screenshot(path='/tmp/s_tpl.png')
        sid=await pg.evaluate("AQ_SLIDES.findIndex(s=>s.id==='l4full')"); await pg.evaluate(f'AQ_App.go({sid})'); await pg.wait_for_timeout(200); await pg.screenshot(path='/tmp/s_full.png')
        # play inside preview slide (http needed? file ok)
        sid=await pg.evaluate("AQ_SLIDES.findIndex(s=>s.id==='l3p')"); await pg.evaluate(f'AQ_App.go({sid})'); await pg.click('[data-play]'); await pg.wait_for_timeout(3500); await pg.screenshot(path='/tmp/s_play.png')
        print('errors',errs[:5])
        # mobile
        m=await b.new_page(viewport={'width':390,'height':844})
        await m.goto('file://'+R+'index.html#s=s11'); await m.wait_for_timeout(600); await m.screenshot(path='/tmp/mob.png')
        # single file
        s=await b.new_page(viewport={'width':1366,'height':768}); e2=[]; s.on('pageerror',lambda e: e2.append(str(e)))
        await s.goto('file://'+R+'dist/ArcadeQuest_offline.html#s=l3bp'); await s.wait_for_timeout(800); await s.screenshot(path='/tmp/single.png')
        imgs=await s.evaluate('''()=>[...document.images].filter(i=>!i.complete||i.naturalWidth===0).map(i=>i.src.slice(0,60))''')
        print('single errors',e2[:3],'broken imgs',imgs[:5])
        await b.close()
asyncio.run(main())
