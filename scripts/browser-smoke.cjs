const { chromium } = require('playwright')
const assert = require('node:assert/strict')

async function main() {
  const browser = await chromium.launch({ headless: true })
  try {
    for (const width of [320, 375, 768, 1280]) {
      for (const colorScheme of ['light', 'dark']) {
        const page = await browser.newPage({ viewport: { width, height: 900 }, colorScheme, reducedMotion: 'reduce' })
        try {
          const errors = []
          page.on('pageerror', error => errors.push(error.message))
          await page.goto('http://127.0.0.1:4173/', { waitUntil: 'load' })
          await page.locator('h1').waitFor({ state: 'visible' })
          assert.equal(await page.locator('h1').count(), 1)
          assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Horizontal overflow at ' + width + ' ' + colorScheme)
          await page.keyboard.press('Tab')
          assert.equal(await page.evaluate(() => document.activeElement.getAttribute('href')), '#conteudo')
          await page.keyboard.press('Enter')
          assert.equal(await page.evaluate(() => document.activeElement.id), 'conteudo')
          for (const id of ['sobre', 'servicos', 'contato']) {
            await page.locator('nav a[href="#' + id + '"]').click()
            assert.equal(new URL(page.url()).hash, '#' + id)
            assert.equal(await page.locator('#' + id).count(), 1)
          }
          assert.ok(await page.locator('a[href^="https://wa.me/"]').first().isVisible())
          assert.deepEqual(errors, [])
          console.log('Browser smoke passed:', width, colorScheme)
        } finally { await page.close() }
      }
    }
  } finally { await browser.close() }
}
main().catch(error => { console.error(error); process.exitCode = 1 })
