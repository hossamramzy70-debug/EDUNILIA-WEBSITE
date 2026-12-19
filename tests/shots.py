"""لقطات واختبار كل صفحات الموقع على الكمبيوتر والموبايل بالعربي والإنجليزي."""
import sys,pathlib
from playwright.sync_api import sync_playwright
OUT=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else '/tmp/edu');OUT.mkdir(exist_ok=True)
BASE='http://localhost:8411/'
PAGES=['index.html','sector.html#ai','schools.html','plans.html','downloads.html','brand.html']
errs=[];fails=[]
def check(c,msg):
    print(('PASS ' if c else 'FAIL ')+msg)
    if not c: fails.append(msg)
with sync_playwright() as p:
    b=p.chromium.launch()
    for vw,(w,h) in {'desk':(1366,860),'mob':(390,844)}.items():
        for lang in ['en','ar']:
            c=b.new_context(viewport={'width':w,'height':h},reduced_motion='reduce');pg=c.new_page()
            pg.on('pageerror',lambda e:errs.append(str(e)))
            pg.on('console',lambda m:m.type=='error' and 'ERR_TUNNEL' not in m.text and 'fonts.g' not in m.text and errs.append(m.text))
            pg.add_init_script(f"localStorage.setItem('edu-lang','{lang}')")
            for u in PAGES:
                pg.goto(BASE+u);pg.wait_for_timeout(500)
                n=u.split('.')[0]
                pg.screenshot(path=str(OUT/f'{vw}-{lang}-{n}.png'))
                if vw=='desk' and lang=='en': pg.screenshot(path=str(OUT/f'full-{n}.png'),full_page=True)
                check(not pg.evaluate('document.documentElement.scrollWidth>innerWidth'),f'{vw} {lang} {u} no sideways scroll')
                check(pg.evaluate("document.dir")==('rtl' if lang=='ar' else 'ltr'),f'{vw} {lang} {u} direction')
                check(pg.evaluate("[...document.querySelectorAll('[data-i18n]')].every(n=>n.textContent.trim())"),f'{vw} {lang} {u} all texts filled')
                check(pg.evaluate("[...document.querySelectorAll('svg use')].length>0"),f'{u} icons present')
            c.close()
    c=b.new_context(viewport={'width':1366,'height':860});pg=c.new_page();pg.add_init_script("localStorage.setItem('edu-lang','en')")
    pg.goto(BASE+'sector.html#cloud');pg.wait_for_timeout(300);check('Cloud' in pg.inner_text('#sx h2'),'sector from hash')
    pg.click('#tabs a[href="#ai"]');pg.wait_for_timeout(200);check('AI' in pg.inner_text('#sx h2'),'sector tab switch')
    pg.goto(BASE+'downloads.html');pg.wait_for_timeout(300);n0=pg.locator('.dr').count()
    pg.click('[data-pf=windows]');check(pg.locator('.dr').count()==1,'download filter')
    pg.click('[data-pf=all]');pg.fill('#q','zzz');check(pg.locator('.dr').count()==0 and 'No results' in pg.inner_text('#list'),'download search empty state')
    check(n0==6,'six download rows')
    pg.fill('#q','');check(pg.locator('a[download][href$="KEDU-V50.apk"]').count()==1,'android download link');check(pg.locator('a[download][href$="KEDU-V50-Setup.exe"]').count()==1,'windows download link')
    pg.goto(BASE+'plans.html');pg.wait_for_timeout(300);pg.fill('#qbr','4');pg.wait_for_timeout(100);check('ENTERPRISE' in pg.inner_text('#sumL'),'quote suggests enterprise for 4 branches')
    pg.click('#qsend');pg.wait_for_timeout(200);check(pg.evaluate("document.getElementById('demo').open") and 'ENTERPRISE' in pg.input_value('#demoMsg'),'quote fills request dialog')
    pg.click('#demoF button[type=submit]');check('fill' in pg.inner_text('#demoS'),'dialog validates')
    pg.goto(BASE+'index.html');pg.wait_for_timeout(300);pg.click('#lang');check(pg.evaluate('document.dir')=='rtl','language switch')
    pg.goto(BASE+'schools.html');pg.wait_for_timeout(300);check(pg.locator('#avail .ft2').count()==9 and pg.locator('#plan .ft2').count()==3,'school features split')
    c.close()
    # «اسأل إيدونيليا» على الكمبيوتر والموبايل
    for vw,(w,h) in {'desk':(1366,860),'mob':(390,844)}.items():
        for lang in ['ar','en']:
            c=b.new_context(viewport={'width':w,'height':h},reduced_motion='reduce');pg=c.new_page();pg.add_init_script(f"localStorage.setItem('edu-lang','{lang}')")
            pg.goto(BASE+'index.html');pg.wait_for_timeout(400);pg.click('#aeOpen');pg.wait_for_timeout(200)
            pg.fill('#aeIn','pricing' if lang=='en' else 'بكام');pg.press('#aeIn','Enter');pg.wait_for_timeout(300)
            pg.screenshot(path=str(OUT/f'{vw}-{lang}-assistant.png'))
            bx=pg.locator('#aePanel').bounding_box()
            check(bx['x']>=0 and bx['y']>=0 and bx['x']+bx['width']<=w+1 and bx['y']+bx['height']<=h+1,f'{vw} {lang} assistant panel inside screen')
            check(not pg.evaluate('document.documentElement.scrollWidth>innerWidth'),f'{vw} {lang} assistant no sideways scroll')
            check(pg.evaluate("getComputedStyle(document.getElementById('aeIn')).fontSize")=='16px',f'{vw} {lang} assistant input 16px (no phone zoom)')
            c.close()
    b.close()
check(not errs,'no script errors '+str(errs[:3]))
print(f'{len(fails)} failed')
