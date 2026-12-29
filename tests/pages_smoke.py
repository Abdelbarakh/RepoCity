"""Run against VITE_REPOCITY_STATIC=1 build served from /RepoCity/."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import os
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('CHROME_PATH'),headless=True,args=['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
    page=browser.new_page(viewport={'width':1440,'height':1000})
    errors=[];page.on('pageerror',lambda e: errors.append(str(e)))
    page.goto('http://127.0.0.1:8123/RepoCity/',wait_until='networkidle')
    assert page.get_by_text('Browser edition').is_visible()
    assert page.locator('.city-canvas canvas').count()==1
    page.get_by_role('button',name='Import repository').click()
    page.locator('input[type=file]').set_input_files(str(Path('demo/shop').resolve()))
    page.wait_for_selector('.modal',state='hidden')
    assert page.locator('.kpis strong').first.inner_text()=='18'
    assert int(page.locator('.kpis strong').nth(2).inner_text())>0
    page.route('https://api.github.com/repos/example/demo',lambda r:r.fulfill(json={'default_branch':'main'}))
    page.route('https://api.github.com/repos/example/demo/git/trees/main?recursive=1',lambda r:r.fulfill(json={'tree':[{'path':'src/main.ts','type':'blob','size':40},{'path':'src/util.ts','type':'blob','size':40}]}))
    page.route('https://raw.githubusercontent.com/example/demo/main/src/main.ts',lambda r:r.fulfill(body="import {x} from './util';\nconsole.log(x);"))
    page.route('https://raw.githubusercontent.com/example/demo/main/src/util.ts',lambda r:r.fulfill(body='export const x=1;'))
    page.get_by_role('button',name='Import repository').click()
    page.get_by_placeholder('https://github.com/owner/repository').fill('https://github.com/example/demo')
    page.get_by_role('button',name='Analyze GitHub repository').click()
    page.wait_for_selector('.modal',state='hidden')
    assert page.locator('.kpis strong').first.inner_text()=='2'
    assert page.locator('.kpis strong').nth(2).inner_text()=='1'
    assert not errors,errors
    print('Pages smoke passed: subpath, WebGL, local folder analysis, mocked GitHub public import and dependency links')
    browser.close()
