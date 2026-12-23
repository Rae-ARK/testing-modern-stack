import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

for (const width of [360, 768, 1440]) {
  test('report at ' + width, async ({ page }) => {
    const errors = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text())
    })
    await page.setViewportSize({ width, height: 900 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('./')
    await expect(page.getByText('Play motion')).toBeVisible()
    await page.evaluate(() => document.fonts.ready)
    if (process.env.SNAPSHOTS) await page.screenshot({ path: '/tmp/preview-' + width + '.png' })
    await expect(page.getByRole('status')).toContainText('Routes to Opus 5.5')
    await page.getByLabel('Starting model').selectOption('Sonnet 5.6')
    await expect(page.getByRole('status')).toContainText('Stays on Sonnet')
    await page.getByLabel('Starting model').selectOption('Opus 5.6')
    await page.getByLabel('Research task').selectOption('Fine-tuning')
    await expect(page.getByRole('status')).toContainText('Stays on Opus')
    const stage = page.getByRole('button', { name: 'Classifier' })
    await stage.click()
    await expect(page.locator('.explain')).toContainText('automated check')
    await stage.click()
    await page.getByText('Play motion').click()
    await page.getByText('Pause motion').click()
    await page.getByRole('button', { name: 'Restricted', exact: true }).click()
    await expect(page.locator('details:visible')).toHaveCount(1)
    await page.locator('summary').first().focus()
    await page.keyboard.press('Enter')
    await expect(page.locator('details[open]')).toHaveCount(1)
    await page.getByRole('button', { name: 'All', exact: true }).click()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      width,
    )
    if (width !== 768) {
      if (width === 360) await page.getByLabel('Dark reading mode').click()
      const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
        .analyze()
      expect(violations.map((v) => [v.id, v.nodes.map((n) => n.target)])).toEqual([])
    }
    await page.getByText('Privacy policy').click()
    await expect(page.getByRole('heading', { name: 'Privacy policy' })).toBeVisible()
    expect(errors).toEqual([])
  })
}
test('works without WebGL', async ({ page }) => {
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = () => null
  })
  await page.goto('./')
  await page.getByLabel('Research task').selectOption('General coding')
  await expect(page.locator('figure svg')).toBeVisible()
  await expect(page.getByRole('status')).toContainText('Stays on Opus')
})
test('static report', async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false })
  await page.goto('./')
  await expect(page.locator('details')).toHaveCount(5)
  await expect(page.locator('#sources a')).toHaveCount(8)
  await expect(page.locator('article')).toHaveCount(13)
  await page.close()
})
