"""Optional regression tests. Run from the repository root with Playwright and Chromium."""
import json
import os
import shutil
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright, expect


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def ready(page):
    expect(page.locator('#footer .timing')).to_have_text('Actualizado', timeout=45000)
    expect(page.locator('#footer .error')).to_have_count(0)


def edit(page, value, kind='math'):
    page.locator(f'.{kind} .CodeMirror').first.evaluate('(n,s)=>n.CodeMirror.setValue(s)', value)


def new_book(page, mode):
    page.click('.fileBtn')
    page.click('#menu button:first-child')
    page.click(f'dialog [value="{mode}"]')
    page.click('dialog button[type=submit]')
    ready(page)


def test(browser, url):
    ctx = browser.new_context(locale='es-ES', ignore_https_errors=os.getenv('TEST_PROXY') == '1')
    page = ctx.new_page()
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.goto(url)
    ready(page)
    expect(page.locator('.cell')).to_have_count(25)
    page.select_option('#language','en')
    expect(page.locator('.timing')).to_have_text('Updated')
    expect(page.locator('.cell').first).to_contain_text('Welcome')
    page.select_option('#language','es')
    ready(page)
    edit(page, 'function broken(', 'js')
    page.wait_for_timeout(650)
    page.click('#aiButton')
    expect(page.locator('dialog .warn')).to_contain_text('sin aplicar')
    page.keyboard.press('Escape')
    page.reload()
    ready(page)
    expect(page.locator('.jsStatus')).to_contain_text('pendiente')
    expect(page.locator('.js .CodeMirror')).to_contain_text('broken')
    new_book(page, 'empty')
    page.keyboard.type('2+3')
    expect(page.locator('.output')).to_have_text('5')
    page.select_option('#language','en')
    expect(page.locator('#footer')).to_contain_text('1 cell')
    expect(page.locator('.timing')).to_have_text('Updated')
    expect(page.locator('.output')).to_have_text('5')
    expect(page.locator('.CodeMirror')).to_contain_text('2+3')
    page.reload()
    expect(page.locator('#language')).to_have_value('en')
    expect(page.locator('.output')).to_have_text('5')
    page.select_option('#language','es')
    ready(page)
    page.locator('.CodeMirror').click()
    page.keyboard.press('End')
    page.click('.findFn')
    page.select_option('.fnSearch select','MathFran')
    page.fill('.fnSearch input','integral')
    page.click('.fnInfo button')
    expect(page.locator('.output').last).to_contain_text('2')
    page.set_viewport_size(dict(width=375,height=750))
    assert page.evaluate('document.body.scrollWidth <= innerWidth')
    page.set_viewport_size(dict(width=1280,height=900))
    expect(page.locator('#saveState')).to_have_text('Autoguardado activo')
    with page.expect_download() as downloaded:
        page.keyboard.press('Control+s')
    book = json.loads(downloaded.value.path().read_text())
    assert '_applied' not in book and 'mf.integral' in book['cells'][0]['content']
    page.click('button[aria-label="Compartir"]')
    expect(page.locator('#shareact button')).to_be_visible()
    link=page.locator('dialog textarea').input_value()
    assert '#d=' in link
    page.keyboard.press('Escape')
    other = ctx.new_page()
    other.on('pageerror', lambda e: errors.append(str(e)))
    other.goto(link)
    ready(other)
    expect(other.locator('.output')).to_have_count(2)
    expect(other.locator('#saveState')).to_have_text('Sin autoguardado')
    other.goto(url)
    ready(other)
    edit(page, '12+34')
    expect(other.locator('#saveState')).to_contain_text('Resolver')
    edit(other, '7+8')
    other.wait_for_timeout(700)
    stored="JSON.parse(localStorage.getItem('mf.v1.draft')).cells[0].content"
    assert page.evaluate(stored)=='12+34'
    other.click('#saveState')
    other.click('dialog button[type=submit]')
    expect(page.locator('#saveState')).to_contain_text('Resolver')
    assert page.evaluate(stored)=='7+8'
    new_book(other,'advanced')
    expect(other.locator('.cell')).to_have_count(17)
    expect(other.locator('.js-plotly-plot').first).to_be_visible(timeout=30000)
    ready(other)
    other.select_option('#language','en')
    expect(other.locator('.timing')).to_have_text('Updated')
    expect(other.locator('#footer .error')).to_have_count(0)
    page.goto(url+'#ai')
    with page.expect_download() as downloaded:
        page.get_by_text('Descargar SKILL.md', exact=True).click()
    assert downloaded.value.path().read_bytes()==Path('SKILL.md').read_bytes()
    ctx.close()
    assert not errors,errors
    print('HTTP browser tests passed')
    if os.getenv('HTTP_ONLY')=='1':
        print('SKIP file:// (HTTP_ONLY)')
        return
    local=browser.new_page(locale='es-ES',ignore_https_errors=os.getenv('TEST_PROXY')=='1')
    local.on('pageerror', lambda e: errors.append(str(e)))
    local.goto(Path('index.html').resolve().as_uri())
    ready(local)
    assert not errors,errors
    print('Browser tests passed')


if __name__ == '__main__':
    with ThreadingHTTPServer(('127.0.0.1',0),Handler) as server, sync_playwright() as pw:
        threading.Thread(target=server.serve_forever,daemon=True).start()
        browser=pw.chromium.launch(executable_path=shutil.which('chromium'))
        try:
            test(browser,f'http://127.0.0.1:{server.server_port}/index.html')
        finally:
            browser.close()
            server.shutdown()
