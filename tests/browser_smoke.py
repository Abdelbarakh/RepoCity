from playwright.sync_api import sync_playwright
from pathlib import Path
import os
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('CHROME_PATH'),headless=True,args=['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
    page=browser.new_page(viewport={'width':1440,'height':1000},device_scale_factor=1)
    errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.goto('http://127.0.0.1:8000/',wait_until='networkidle')
    page.wait_for_timeout(1200)
    page.screenshot(path='../RepoCity-desktop.png',full_page=True)
    assert page.locator('.city-canvas canvas').count()==1
    assert page.locator('.kpis strong').first.inner_text()=='18'
    page.get_by_role('button',name='Switch to dark mode').click()
    assert page.locator('.app.dark').count()==1
    page.wait_for_timeout(700)
    page.screenshot(path='assets/screenshots/desktop-dark.png',full_page=True)
    page.reload(wait_until='networkidle')
    assert page.locator('.app.dark').count()==1
    page.get_by_role('button',name='Switch to light mode').click()
    assert page.locator('.app.dark').count()==0
    page.get_by_role('button',name='View source preview').click()
    assert page.locator('pre').is_visible()
    page.get_by_role('button',name='Hide source preview').click()
    page.locator('.filters select').first.select_option('auth')
    assert page.locator('.kpis strong').first.inner_text()=='4'
    page.get_by_role('button',name='Clear filters').click()
    assert page.locator('.kpis strong').first.inner_text()=='18'
    page.get_by_role('button',name='Security',exact=False).first.click()
    assert page.get_by_text('Review findings (0)').is_visible()
    page.get_by_role('button',name='Import repository').click()
    page.locator('input[type=file]').set_input_files(str(Path('demo/shop').resolve()))
    page.wait_for_selector('.modal',state='hidden',timeout=15000)
    assert page.locator('.kpis strong').first.inner_text()=='18'
    page.set_viewport_size({'width':390,'height':844})
    page.wait_for_timeout(800)
    page.screenshot(path='../RepoCity-mobile.png',full_page=True)
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
    page.get_by_role('button',name='Switch to dark mode').click()
    page.wait_for_timeout(600)
    page.screenshot(path='assets/screenshots/mobile-dark.png',full_page=True)
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
    assert not errors,errors
    print('Browser smoke: 3D canvas, module filter, reset, security view, real folder upload, mobile width and no JS errors passed.')
    browser.close()
