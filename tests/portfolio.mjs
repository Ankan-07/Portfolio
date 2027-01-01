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
  await button('Ankan Banerjee').click()
  await page.getByRole('heading', { name: 'Hey, I’m Ankan!' }).waitFor()
  await page.keyboard.press('Escape')
  await page.locator('.profile').waitFor({ state: 'detached' })
  const toggle = page.getByRole('switch')
  await toggle.click()
  assert.match(await page.locator('.trace').innerText(), /429/)
  await toggle.click()
  assert.match(await page.locator('.trace').innerText(), /NVIDIA NIM/)
  const download = page.locator('.resume[download]')
  const path = await download.getAttribute('href')
  assert.equal(path, '/Ankan-Banerjee-Resume.pdf')
  assert.deepEqual(
    await readFile('dist' + path),
    await readFile('public/Ankan-Banerjee-Resume.pdf'),
  )

  await page.getByRole('link', { name: 'View projects' }).click()
  const galleries = page.locator('.gallery')
  assert.equal(await galleries.count(), 5)
  for (const [i, count] of [1, 4, 3, 1, 1].entries()) {
    const gallery = galleries.nth(i)
    await gallery.locator('.screen').click()
    const viewer = gallery.locator('dialog[open]')
    await viewer.waitFor()
    for (let j = 0; j < count; j++) {
      await viewer.locator('img').evaluate((img) => img.decode())
      if (count > 1) await viewer.getByRole('button', { name: 'Next screenshot' }).click()
    }
    await page.keyboard.press('Escape')
    await viewer.waitFor({ state: 'hidden' })
  }
  await button('List view').click()
  const cards = page.locator('article h3 button')
  assert.equal(await cards.count(), 5)
  for (const card of await cards.all()) {
    await card.click()
    await page.locator('dialog[open]').waitFor()
    assert.equal(await page.locator('dialog li').count(), 4)
    await page.locator('.architecture svg g[role=button]').last().click()
    await page.locator('.architecture li button').last().click()
    assert(await page.locator('.architecture li').last().locator('p').isVisible())
    if (await page.getByRole('button', { name: 'Simulation', exact: true }).count()) {
      await button('Simulation').click()
    }
    if (await page.locator('.demo input').count()) {
      await page.locator('.demo input').press('Home')
      assert.match(await page.locator('output').innerText(), /0.000/)
    }
    if (await page.locator('.demo .choices').count()) {
      await page.locator('.demo .choices button').first().click()
      assert.match(await page.locator('blockquote').innerText(), /Duels/)
    }
    await page.keyboard.press('Escape')
    await page.locator('dialog.details').waitFor({ state: 'detached' })
    assert(await card.evaluate((el) => el === document.activeElement))
  }
  await button('Grid view').click()
  for (const name of ['Try retrieval', 'Simulate drift']) {
    await button(name).click()
    await page.locator('.demo').waitFor()
    await button('Close project').click()
  }
  for (const width of [1440, 1170, 1101, 1024, 901, 851, 800, 741, 740, 500, 440, 390, 360, 320]) {
    await page.setViewportSize({ width, height: 844 })
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width)
  }
  await button('Open menu').click()
  await page.getByRole('link', { name: 'Projects', exact: true }).click()
  await cards.first().click()
  await button('Close project').click()
  await page.locator('dialog.details').waitFor({ state: 'detached' })
  await button('Switch to light theme').click()
  await page.reload({ waitUntil: 'networkidle' })
  await button('Switch to dark theme').waitFor()
  assert.deepEqual(errors, [])
  console.log('Portfolio checks passed.')
} finally {
  await browser.close()
}
