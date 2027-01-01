import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'chrome' })
try {
  const page = await browser.newPage({ reducedMotion: 'reduce' })
  page.setDefaultTimeout(5000)
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('response', (r) => {
    if (r.status() >= 400) errors.push(r.url())
  })
  const button = (name) => page.getByRole('button', { name, exact: true })
  const origin = 'http://localhost'
  await page.route('**/*', (route) => {
    const url = new URL(route.request().url())
    if (url.origin !== origin) return route.abort()
    const path = url.pathname === '/' ? '/index.html' : url.pathname
    return route.fulfill({ path: 'dist' + path })
  })
  await page.goto(origin, { waitUntil: 'networkidle' })
  await button('Play animation').waitFor()
  await button('Play animation').click()
  await button('Pause animation').click()
  const download = page.locator('.resume[download]')
  const path = await download.getAttribute('href')
  assert.equal(path, '/Ankan-Banerjee-Resume.pdf')
  assert.deepEqual(
    await readFile('dist' + path),
    await readFile('public/Ankan-Banerjee-Resume.pdf'),
  )

  await page.getByRole('link', { name: 'View projects' }).click()
  await button('List view').click()
  const cards = page.locator('article h3 button')
  assert.equal(await cards.count(), 5)
  for (const card of await cards.all()) {
    await card.click()
    await page.locator('dialog[open]').waitFor()
    assert.equal(await page.locator('dialog li').count(), 4)
    await page.keyboard.press('Escape')
    await page.locator('dialog').waitFor({ state: 'detached' })
    assert(await card.evaluate((el) => el === document.activeElement))
  }
  await button('Grid view').click()
  const toggle = page.getByRole('switch')
  await toggle.click()
  assert.equal(await page.locator('.route li').count(), 5)
  for (const width of [1440, 1170, 1101, 1024, 901, 851, 800, 741, 740, 500, 440, 390, 360, 320]) {
    await page.setViewportSize({ width, height: 844 })
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width)
  }
  await toggle.click()
  assert.equal(await page.locator('.route li').count(), 4)
  await button('Open menu').click()
  await page.getByRole('link', { name: 'Projects', exact: true }).click()
  await cards.first().click()
  await button('Close project').click()
  await page.locator('dialog').waitFor({ state: 'detached' })
  await button('Switch to light theme').click()
  await page.reload({ waitUntil: 'networkidle' })
  await button('Switch to dark theme').waitFor()
  assert.deepEqual(errors, [])
  console.log('Portfolio checks passed.')
} finally {
  await browser.close()
}
