// Run after building with the same Playwright installation as navigation.cjs.
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { chromium, firefox, webkit } = require('playwright');
const origin = 'http://localhost:4399';

for (const engine of [chromium, firefox, webkit]) {
  test(`Ilustrasi: ${engine.name()}`, async t => {
    const browser = await engine.launch();
    t.after(() => browser.close());
    const page = await browser.newPage({ hasTouch: true, reducedMotion: 'reduce', viewport: { width: 1152, height: 800 } });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.setDefaultTimeout(6000);
    await page.route('**/*', route => {
      const url = new URL(route.request().url());
      if (url.origin !== origin) return route.abort();
      return route.fulfill({ path: 'dist' + url.pathname + (url.pathname.endsWith('/') ? 'index.html' : '') });
    });
    const go = path => page.goto(origin + path);
    const first = selector => page.locator(selector).first();
    await go('/');
    await first('.sky-toggle').press('Space');
    assert(await first('.sky-toggle').isChecked());
    await go('/isteri/');
    await page.locator('#phone-bubbles summary').nth(1).press('Enter');
    assert(await page.locator('#phone-bubbles .fact').nth(1).isVisible());
    assert.equal(await page.locator('.trust-info').count(), 4);
    for (const item of await page.locator('.trust-info').all()) {
      await item.locator('summary').tap();
      assert(await item.evaluate(el => el.open));
    }
    await go('/kisah/');
    const tabs = page.locator('#chooser [role=tab]');
    assert.equal(await tabs.count(), 6);
    await tabs.first().press('End');
    assert(await page.locator('#babak-opah').isVisible());
    await tabs.last().press('ArrowRight');
    assert(await page.locator('#babak-anak').isVisible());
    await page.locator('[data-step="1"]').tap();
    assert.equal(await tabs.nth(1).getAttribute('aria-selected'), 'true');
    await tabs.nth(4).tap();
    assert.equal(await page.locator('[role=tabpanel]:visible a').getAttribute('href'), '/kisah/matang/');
    await first('.cast summary').press('Enter');
    assert(await first('.cast details p').isVisible());
    await go('/anatomi/');
    assert.equal(await page.locator('[data-pelvis-map]').count(), 2);
    for (const map of await page.locator('[data-pelvis-map]').all()) {
      const part = map.locator('svg > g[role="button"]').nth(1);
      await part.press('Enter');
      await map.locator('svg > g.active[aria-expanded="true"]').nth(0).waitFor();
      assert(await map.locator('details').nth(1).evaluate(el => el.open));
      await map.locator('input').press('End');
      assert.equal(await map.locator('output').textContent(), '200%');
    }
    await first('.vmap-chip[data-chip="glans"]').tap();
    assert.equal(await first('.vmap-part[data-part="glans"]').getAttribute('aria-pressed'), 'true');
    await first('.vmap-part[data-part="glans"]').press('Space');
    assert.equal(await first('.vmap-chip[data-chip="glans"]').getAttribute('aria-pressed'), 'false');
    await first('.cs-range').press('End');
    assert.equal(await first('.cs-band.active').getAttribute('data-band'), 'luteal');
    await go('/suami/anatomi/');
    assert.equal(await page.locator('.atlas figure svg').count(), 4);
    for (const svg of await page.locator('.atlas figure svg').all()) {
      const pin = svg.locator('a').first();
      await pin.press('Enter');
      await svg.locator('a[aria-expanded="true"]').first().waitFor();
    }
    await go('/kisah/remaja/');
    await first('[data-zone="perut"]').tap();
    assert(await first('[data-pain-map] input[value="perut"]').isChecked());
    await go('/topik/sunat-perempuan/');
    await first('.fgm .chip-j2').tap();
    assert(await first('.fgm .d-j2').isVisible());
    for (const [path, count] of [['/teknik/', 37], ['/posisi/', 24]]) {
      await go(path);
      if (await page.locator('dialog:modal').count()) await page.locator('[data-age-confirm]').click();
      const controls = page.locator('[data-playback]');
      assert.equal(await controls.count(), count);
      assert(await controls.evaluateAll(nodes => nodes.every(n => {
        const svg = n.previousElementSibling.querySelector('svg');
        return !n.hidden && svg.animationsPaused() && svg.querySelector('animate,animateTransform,animateMotion');
      })));
      const player = controls.first();
      await player.locator('[data-toggle]').press('Enter');
      await page.waitForFunction(() => !document.querySelector('[data-playback]').previousElementSibling.querySelector('svg').animationsPaused());
      await player.locator('[data-toggle]').tap();
      assert(await player.evaluate(n => n.previousElementSibling.querySelector('svg').animationsPaused()));
      await player.locator('[data-restart]').tap();
      assert.equal(await player.locator('[data-toggle]').textContent(), 'Jeda');
      await page.evaluate(() => {
        window.motionChanged = new Promise(resolve => {
          matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', () => resolve(true), { once: true });
        });
      });
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      await page.evaluate(() => window.motionChanged);
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.waitForFunction(() => document.querySelector('[data-toggle]').textContent === 'Main');
    }
    assert.deepEqual(errors, []);
  });
}
