import { test, expect, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

async function signIn(page: Page) {
  const email = crypto.randomUUID() + '@example.com'
  const password = crypto.randomUUID()
  const response = await page.request.post('/api/auth/sign-up/email', { data: { name: 'Studio QA', email, password } })
  expect(response.ok()).toBeTruthy()
  await page.context().clearCookies()
  await page.goto('/auth/sign-in')
  await page.getByLabel('Email').fill(email)
  await page.getByLabel('Password').fill(password)
  await page.getByRole('button', { name: 'Sign in' }).click()
  await expect(page.getByRole('combobox', { name: 'Connector' })).toHaveValue('mock')
}

async function submit(page: Page, prompt: string) {
  await page.getByLabel('Prompt').fill(prompt)
  await page.getByRole('button', { name: 'Generate', exact: true }).click()
}

test('mock connector failure and manual retry', async ({ page }) => {
  await signIn(page)
  await submit(page, 'Fail until retry ' + crypto.randomUUID())
  await expect(page.getByRole('alert')).toContainText('Simulated connector failure', { timeout: 15000 })
  const [failed] = await (await page.request.get('/api/generations')).json()
  expect(failed.status).toBe('failed')
  const retried = page.waitForResponse(r => r.url().endsWith('/api/generations/' + failed.id + '/retry')
    && r.request().method() === 'POST')
  await page.getByRole('button', { name: 'Retry' }).click()
  expect(await (await retried).json()).toMatchObject({ id: failed.id, status: 'queued', error: null })
  await expect(page.locator('.live')).toHaveText('Ready: image')
  await expect(page.getByRole('img')).toHaveJSProperty('naturalWidth', 1024)
  await expect(page.locator('.generation')).toHaveCount(1)
})

test('accounts isolate jobs and saved connections, including edits', async ({ page, browser }) => {
  await signIn(page)
  await submit(page, 'First account')
  await expect(page.locator('.live')).toHaveText('Ready: image')
  const [job] = await (await page.request.get('/api/generations')).json()
  await page.getByRole('link', { name: 'Manage connections' }).click()
  await page.getByLabel('Provider').selectOption('deepseek')
  await page.getByLabel('Label (optional)').fill('Writing')
  const key = crypto.randomUUID()
  await page.getByLabel('API key').fill(key)
  await page.getByRole('button', { name: 'Save connection' }).click()
  await page.getByRole('button', { name: 'Edit' }).click()
  await expect(page.getByLabel('API key')).toHaveValue('')
  await page.getByLabel('Label (optional)').fill('Campaigns')
  await page.getByRole('button', { name: 'Update connection' }).click()
  await expect(page.locator('.connection-head')).toContainText('Campaigns')
  const [connection] = await (await page.request.get('/api/connections')).json()
  expect(connection).toMatchObject({ provider: 'deepseek', label: 'Campaigns', hasKey: true })
  expect(connection).not.toHaveProperty('apiKey')
  expect(JSON.stringify(connection)).not.toContain(key)
  const url = '/api/connections/' + connection.id
  const data = { provider: 'deepseek', baseUrl: 'https://provider.example' }
  expect((await page.request.put(url, { data })).status()).toBe(400)
  const other = await browser.newPage({ baseURL: new URL(page.url()).origin })
  try {
    await signIn(other)
    await submit(other, 'Second account')
    await expect(other.locator('.live')).toHaveText('Ready: image')
    const jobs = await (await other.request.get('/api/generations')).json()
    expect(jobs.map((item: { prompt: string }) => item.prompt)).toEqual(['Second account'])
    expect((await other.request.get('/api/generations/' + job.id)).status()).toBe(404)
    expect((await other.request.post('/api/generations/' + job.id + '/retry')).status()).toBe(404)
    expect(await (await other.request.get('/api/connections')).json()).toEqual([])
    expect((await other.request.put(url, { data })).status()).toBe(404)
    expect((await other.request.delete(url)).status()).toBe(404)
    expect((await other.request.post('/api/generations', {
      data: { type: 'text', prompt: 'Other account', connector: connection.id },
    })).status()).toBe(400)
  } finally {
    await other.close()
  }
  page.once('dialog', dialog => dialog.accept())
  await page.getByRole('button', { name: 'Remove' }).click()
  await expect(page.locator('.connection')).toHaveCount(0)
})

test('Studio plays a clip after simulated Replicate polling and R2 upload', async ({ page }) => {
  await signIn(page)
  await page.evaluate(async () => {
    const canvas = document.createElement('canvas')
    const context = canvas.getContext('2d')!
    const recorder = new MediaRecorder(canvas.captureStream(10), { mimeType: 'video/webm' })
    const data = new Promise<Blob>(resolve => {
      recorder.ondataavailable = e => resolve(e.data)
    })
    recorder.start()
    for (const color of ['navy', 'blue', 'teal']) {
      context.fillStyle = color
      context.fillRect(0, 0, canvas.width, canvas.height)
      await new Promise(resolve => setTimeout(resolve, 200))
    }
    recorder.stop()
    await fetch('/api/test-clip', { method: 'POST', body: await data })
  })
  await page.getByRole('button', { name: 'Video' }).click()
  await page.getByRole('combobox').selectOption('replicate')
  await submit(page, 'Color sample')
  const video = page.locator('video')
  await expect(video).toHaveAttribute('src', /\/api\/test-media\/generations\//, { timeout: 12000 })
  await video.evaluate(async (element: HTMLVideoElement) => {
    element.muted = true
    await element.play()
  })
  await expect.poll(() => video.evaluate((element: HTMLVideoElement) => element.currentTime)).toBeGreaterThan(0)
  const [job] = await (await page.request.get('/api/generations')).json()
  expect(job.resultUrl).toBe(await video.getAttribute('src'))
  expect(job.resultText).toBeNull()
  expect(job.mimeType).toBe('video/webm')
  expect(job.resultUrl).toMatch(/\.webm$/)
})

for (const width of [360, 768, 1280]) {
  test('Studio keyboard, contrast and reduced motion at ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await signIn(page)
    await submit(page, 'A bright photo ' + 'x'.repeat(100))
    await expect(page.locator('[aria-live=polite].live')).toHaveText('Ready: image')
    await expect(page.getByRole('img')).toHaveJSProperty('naturalWidth', 1024)
    await page.getByLabel('Prompt').fill('Another photo')
    await expect(page.locator('.generation')).toHaveCSS('animation-name', 'none')
    await expect(page.locator('.status-succeeded')).toHaveCSS('animation-name', 'none')
    const tab = page.getByRole('button', { name: 'Video' })
    const initialColor = await tab.evaluate(element => getComputedStyle(element).color)
    await tab.hover()
    await page.mouse.down()
    await expect(tab).toHaveCSS('transform', 'none')
    await page.mouse.up()
    await expect(tab).toHaveAttribute('aria-pressed', 'true')
    await page.mouse.move(0, 0)
    await expect(tab).not.toHaveCSS('color', initialColor)
    const controls = page.locator('a,button:enabled,input:enabled,select:enabled,textarea:enabled')
    await page.keyboard.press('Tab')
    await controls.first().focus()
    for (const control of await controls.all()) {
      await expect(control).toBeFocused()
      await expect(control).toHaveCSS('outline-style', 'solid')
      const box = await control.boundingBox()
      expect(Math.min(box!.width, box!.height)).toBeGreaterThanOrEqual(44)
      await page.keyboard.press('Tab')
    }
    await page.getByRole('button', { name: 'Use in post' }).click()
    await expect(page.locator('.live-notice')).toHaveText('Added to the post draft.')
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    const audit = await new AxeBuilder({ page }).withRules(['color-contrast']).analyze()
    expect(audit.violations).toEqual([])
  })
}
