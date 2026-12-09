import sys,pathlib
from playwright.sync_api import sync_playwright
OUT=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else '/tmp/edu');OUT.mkdir(exist_ok=True)
errs=[]
with sync_playwright() as p:
    b=p.chromium.launch()
    for name,w,h,lang in [('desk-en',1366,860,'en'),('desk-ar',1366,860,'ar'),('mob-en',390,844,'en'),('mob-ar',390,844,'ar'),('tab',820,1100,'en')]:
        c=b.new_context(viewport={'width':w,'height':h},reduced_motion='reduce');pg=c.new_page()
        pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:m.type=='error' and errs.append(m.text))
        pg.add_init_script(f"localStorage.setItem('edu-lang','{lang}')")
        pg.goto('http://localhost:8411/');pg.wait_for_timeout(1500)
        pg.screenshot(path=str(OUT/f'{name}.png'))
        pg.screenshot(path=str(OUT/f'{name}-full.png'),full_page=True)
        ov=pg.evaluate('document.documentElement.scrollWidth>innerWidth');print(name,'overflow' if ov else 'ok')
        if name=='desk-en':
            pg.click('#lang');pg.wait_for_timeout(200);print('lang toggled ->',pg.evaluate('document.dir'))
            pg.click('.hero [data-demo]');pg.wait_for_timeout(200);print('dialog',pg.evaluate("document.getElementById('demo').open"))
            pg.click('#demoF button[type=submit]');print('err:',pg.inner_text('#demoS'))
            pg.fill('[name=name]','x');pg.fill('[name=org]','y');pg.click('#demoF button[type=submit]');print('ok:',pg.inner_text('#demoS'))
        if name=='mob-en':
            pg.click('#burger');pg.wait_for_timeout(200);print('menu',pg.evaluate("getComputedStyle(nav).display"));pg.screenshot(path=str(OUT/'mob-menu.png'))
        c.close()
    b.close()
print('errors',errs)
