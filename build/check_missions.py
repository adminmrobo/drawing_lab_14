# 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요). 직접 조작하기 전에는 미션이 판정되지 않아야 하고, 조작하면 판정돼야 한다.
import asyncio
from playwright.async_api import async_playwright
async def setr(page,sc,name,v):
    await page.evaluate("([sc,n,v])=>{const e=document.querySelector('#'+sc+' [name=\"'+n+'\"]');if(e.type==='checkbox'){e.checked=v;}else e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));}",[sc,name,v])
async def done(page,sc): return await page.evaluate("sc=>[...document.querySelectorAll('#'+sc+' .missions li')].map(l=>l.classList.contains('done'))",sc)
TARGETS={'adult':dict(heads=7,sh=1.35,hip=1.35,crot=0.5,seg=1),'male':dict(heads=7.5,sh=2,hip=1.3,crot=0.5,seg=1),
 'neutral':dict(heads=6.5,sh=1.6,hip=1.3,crot=0.5,seg=1),'chibi':dict(heads=2.5,sh=1.2,hip=1.2,crot=0.5,seg=1)}
async def main():
    ok=True
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        page=await b.new_page();await page.route('**/fonts.g*/**',lambda r: r.abort())
        errs=[];page.on("pageerror",lambda e: errs.append(str(e)))
        await page.goto("http://localhost:8765/practice/index.html#assemble");await page.wait_for_timeout(800)
        r0=await done(page,'assemble');print('assemble before',r0);ok&=not any(r0)
        for t,vals in TARGETS.items():
            await setr(page,'assemble','target',t)
            for n,v in vals.items(): await setr(page,'assemble',n,v)
        r=await done(page,'assemble');print('assemble after',r);ok&=all(r)
        await page.click('.tabs button[data-t=guess]')
        r0=await done(page,'guess');print('guess before',r0);ok&=not any(r0)
        for _ in range(40):
            ans=await page.get_attribute('#guess .g1','data-ans')
            await page.click(f'#guess [data-e={ans}]');await page.wait_for_timeout(650)
        r=await done(page,'guess');print('guess after',r);ok&=all(r)
        await page.click('.tabs button[data-t=workshop]')
        r0=await done(page,'workshop');print('workshop before',r0);ok&=not any(r0)
        for goal,vals in (('mug',dict(ratio='adult7',pose='contra',hand='mug',foot='planted',lens='std',cloth='cardigan',who='moa')),('reach',dict(ratio='adult7',pose='reach',hand='open',foot='planted',lens='wide',cloth='cardigan',who='moa'))):
            await setr(page,'workshop','goal',goal)
            for n,v in vals.items(): await setr(page,'workshop',n,v)
        r=await done(page,'workshop');print('workshop after',r);ok&=all(r)
        await page.click('.tabs button[data-t=desk]')
        SYM=['머리가 크고 다리가 짧다','손가락이 엉켜','뒤꿈치가 뜨고','통째로 기울어','같은 크기라 밋밋','두 렌즈가 같은 폭','왼쪽에 달려','설정보다 어려']
        CA=['① 비율 — 가랑이가 가운데보다 아래','② 부품 — 손의 모양·쥐는 법','② 부품 — 발이 땅에 닿지 않음','③ 포즈 — 어깨선·골반선이 같은 쪽','④ 렌즈 — 원근이 없음','⑤ 소품 — 안경에 원근이 없음','⑤ 고정값 — 리본이 반대쪽','① 비율 — 등신·나이가 설정과 다름']
        r0=await done(page,'desk');print('desk before',r0);ok&=not any(r0)
        for _ in range(60):
            sym=await page.text_content('#desk .sym');k=[i for i,s in enumerate(SYM) if s in sym][0]
            await page.click(f"#desk .deskopts button:text-is('{CA[k]}')");await page.wait_for_timeout(560)
        r=await done(page,'desk');print('desk after',r);ok&=all(r)
        await page.goto("http://localhost:8765/practice/sheet.html");await page.wait_for_timeout(600)
        n=await page.evaluate("document.querySelectorAll('.tsheet .tcut').length");print('sheet cells',n);ok&=n==12
        await page.click('[data-mode=sample]');await page.wait_for_timeout(200)
        t=await page.text_content('.tsheet');good='콘트라포스토' in t and '꼬마' in t;print('sheet sample',good);ok&=good
        print('errors',errs);ok&=not errs
        await b.close()
    print('미션 점검 통과' if ok else '미션 점검 실패')
asyncio.run(main())
