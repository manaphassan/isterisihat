// Run after building, with Playwright and its three browsers installed.
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { chromium, firefox, webkit } = require('playwright');

const origin = 'http://localhost:4399';
const weather = 'https://www.met.gov.my/';

for (const engine of [chromium, firefox, webkit]) {
  test(engine.name(), async t => {
    const browser = await engine.launch();
    t.after(() => browser.close());
    const page = await browser.newPage({ viewport: { width: 375, height: 740 }, reducedMotion: 'reduce' });
    page.setDefaultTimeout(5000);
    let exitHeaders;
    const intercept = route => {
      const url = new URL(route.request().url());
      if (url.href === weather) {
        exitHeaders = route.request().headers();
        return route.fulfill({ contentType: 'text/html', body: 'Weather' });
      }
      if (url.origin !== origin) return route.abort();
      const path = url.pathname.endsWith('/') ? url.pathname + 'index.html' : url.pathname;
      return route.fulfill({ path: 'dist' + path });
    };
    await page.route('**/*', intercept);
    const go = path => page.goto(origin + path);
    const press = key => page.keyboard.press(key);
    const focused = async selector => assert(await page.locator(selector).evaluate(el => el === document.activeElement), selector);

    await go('/dewasa/topik/posisi/');
    const dialog = page.locator('dialog:modal');
    await dialog.waitFor();
    await page.locator('[data-gated] a').first().evaluate(el => el.focus());
    await focused('[data-age-confirm]');
    await press('Shift+Tab');
    await focused('dialog a[rel="noreferrer"]');
    await press('Tab');
    await focused('[data-age-confirm]');
    await press('Tab');
    await focused('dialog a[href="/topik/"]');
    await press('Enter');
    await page.waitForURL(origin + '/topik/');
    await go('/posisi/');
    await dialog.locator('a[href="/bantuan/"]').click();
    await page.waitForURL(origin + '/bantuan/');
    await go('/teknik/');
    await dialog.locator('[data-age-confirm]').click();
    await page.locator('#tab-asas').focus();
    for (const [key, id] of [['ArrowRight', 'lanjutan'], ['Home', 'asas'], ['ArrowLeft', 'lanjutan'], ['ArrowRight', 'asas'], ['End', 'lanjutan']]) {
      await press(key);
      await focused('#tab-' + id);
      assert.equal(await page.locator('[role=tab][aria-selected=true]').getAttribute('tabindex'), '0');
      assert(await page.locator('#panel-' + id).isVisible());
    }

    await go('/');
    const menu = page.locator('#guide-menu summary');
    await menu.press('Enter');
    await press('Tab');
    await focused('#guide-menu a:first-child');
    await press('Escape');
    await focused('#guide-menu summary');
    await menu.click();
    await page.locator('#discreet-toggle').click();
    assert.equal(await page.title(), 'Nota');
    for (const [path, selector] of [['/posisi/', '.pos-visual'], ['/teknik/', '.tc-canvas']]) {
      await go(path);
      assert.equal(await dialog.count(), 0);
      assert.equal(await page.title(), 'Nota');
      const image = page.locator(selector).first();
      const filter = () => image.evaluate(el => getComputedStyle(el).filter);
      assert.match(await filter(), /blur/);
      await image.focus();
      await page.waitForFunction(s => getComputedStyle(document.querySelector(s)).filter === 'none', selector);
    }
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await go('/teknik/');
    await page.locator('#tab-asas').press('ArrowRight');
    await focused('#tab-lanjutan');
    assert(await page.locator('#panel-lanjutan').isVisible());
    if (await menu.isVisible()) await menu.click();
    await page.locator('#discreet-toggle').click();
    assert.notEqual(await page.title(), 'Nota');
    await page.locator('header .help').click();
    await page.waitForURL(origin + '/bantuan/');
    await page.locator('#quick-exit').click();
    await page.waitForURL(weather);
    assert.equal(exitHeaders.referer, undefined);
    await go('/teknik/');
    await dialog.waitFor();

    const plain = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 320, height: 720 } });
    await plain.route('**/*', intercept);
    await plain.goto(origin + '/');
    await plain.locator('#guide-menu summary').click({ timeout: 5000 });
    assert(await plain.locator('#guide-menu a').first().isVisible());
    assert(await plain.locator('#discreet-toggle').isHidden());
    await plain.locator('header .help').click({ timeout: 5000 });
    await plain.waitForURL(origin + '/bantuan/', { timeout: 5000 });
    assert(await plain.locator('main a[href="tel:999"]').first().isVisible());

    await plain.goto(origin + '/suami/topik/');
    await plain.locator('a[href="#pilih-bahagian"]').press('Enter');
    await plain.waitForURL(origin + '/suami/topik/#pilih-bahagian', { timeout: 5000 });
    await plain.keyboard.press('Enter');
    assert(await plain.locator('#bahagian-1 ol').isVisible());
  });
}
