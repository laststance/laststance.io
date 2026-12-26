import { expect, test, type Page } from '@playwright/test'

const ARTICLE = '/articles/How-to-use-fakerseed'

/** Answers for CodeSandbox, so its uptime never decides whether this suite passes. */
async function stubCodeSandbox(page: Page): Promise<void> {
  await page.route(/^https:\/\/[\w.-]+\.codesandbox\.io\//, async (route) =>
    route.fulfill({
      contentType: 'text/html',
      body: '<!doctype html><p>stub bundler</p>',
    }),
  )
}

test('the editor and its preview frame load when the reader reaches them, and the article does not move', async ({
  page,
}) => {
  // Arrange
  await stubCodeSandbox(page)
  await page.addInitScript(() => {
    const blocked: string[] = []
    Object.assign(window, { blockedByPolicy: blocked })
    document.addEventListener('securitypolicyviolation', (event) => {
      blocked.push(`${event.effectiveDirective} ${event.blockedURI}`)
    })
  })
  await page.goto(ARTICLE)
  const playground = page.getByRole('figure', { name: 'faker.seed()' })
  const heightBefore = (await playground.boundingBox())?.height

  // Act
  await playground.scrollIntoViewIfNeeded()

  // Assert
  await expect(playground.getByRole('tab', { name: 'App.js' })).toBeVisible()
  await expect(
    playground.frameLocator('iframe').getByText('stub bundler'),
  ).toBeAttached()
  expect((await playground.boundingBox())?.height).toBe(heightBefore)
  expect(await page.evaluate('window.blockedByPolicy')).toEqual([])
})

test('Reset brings the original code back after an edit', async ({ page }) => {
  // Arrange
  await stubCodeSandbox(page)
  await page.goto(ARTICLE)
  const playground = page.getByRole('figure', { name: 'faker.seed()' })
  await playground.scrollIntoViewIfNeeded()
  const editor = playground.locator('.cm-content')
  await expect(editor).toContainText('faker.seed(123)')
  await expect(playground.getByRole('button', { name: 'Reset' })).toBeHidden()

  // Act
  await editor.click()
  await page.keyboard.type('// edited ')
  await expect(editor).toContainText('// edited')
  await playground.getByRole('button', { name: 'Reset' }).click()

  // Assert
  await expect(editor).not.toContainText('// edited')
  await expect(editor).toContainText('faker.seed(123)')
})

test('the result stays at the bottom when a shorter file is opened, and tabs are 44px tall', async ({
  page,
}) => {
  // Arrange
  await stubCodeSandbox(page)
  await page.goto('/articles/CSS-attribute-selector')
  const playground = page.getByRole('figure', { name: 'Attribute selectors' })
  await playground.scrollIntoViewIfNeeded()
  const shorterFile = playground.getByRole('tab', { name: 'index.html' })
  const result = playground.locator('iframe')
  await expect(result).toBeVisible()
  const topBefore = (await result.boundingBox())?.y

  // Act
  await shorterFile.click()
  await expect(playground.locator('.cm-content')).toContainText('no attribute')

  // Assert
  expect((await result.boundingBox())?.y).toBe(topBefore)
  expect((await shorterFile.boundingBox())?.height).toBeGreaterThanOrEqual(44)
})

test('switching the theme keeps what the reader typed', async ({ page }) => {
  // Arrange
  await stubCodeSandbox(page)
  await page.goto(ARTICLE)
  const playground = page.getByRole('figure', { name: 'faker.seed()' })
  await playground.scrollIntoViewIfNeeded()
  const editor = playground.locator('.cm-content')
  await editor.click()
  await page.keyboard.type('// edited ')
  await expect(editor).toContainText('// edited')

  // Act
  await page.getByRole('button', { name: 'Switch to dark theme' }).click()
  await expect(page.locator('html')).toHaveClass(/dark/)

  // Assert
  await expect(playground.getByRole('button', { name: 'Reset' })).toBeVisible()
  await expect(editor).toContainText('// edited')
})

test('the article and its code stay when the editor cannot be downloaded', async ({
  page,
}) => {
  // Arrange
  await page.goto('/articles/CSS-attribute-selector')
  await page.waitForLoadState('networkidle')
  await page.route('**/_next/static/**', async (route) => route.abort())
  const playground = page.getByRole('figure', { name: 'Attribute selectors' })

  // Act
  const failedDownload = page.waitForEvent('requestfailed')
  await playground.scrollIntoViewIfNeeded()
  await failedDownload
  // An error page would replace the article a moment after the failure.
  await page.waitForTimeout(1000)

  // Assert
  await expect(
    page.getByRole('heading', { level: 1, name: 'CSS attribute selector' }),
  ).toBeAttached()
  await expect(playground).toContainText('border: 1px solid blue')
})

test('an article without a playground does not download the editor', async ({
  page,
}) => {
  // Arrange
  const scripts: string[] = []
  page.on('response', async (response) => {
    if (response.request().resourceType() !== 'script') return
    if ((await response.text().catch(() => '')).includes('sp-code-editor')) {
      scripts.push(response.url())
    }
  })

  // Act
  await page.goto('/articles/What-does-T-keyof-T-mean')
  await page.waitForLoadState('networkidle')

  // Assert
  expect(scripts).toEqual([])
})

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('the code of a playground is still there to read', async ({ page }) => {
    // Act
    await page.goto(ARTICLE)

    // Assert
    await expect(
      page.getByRole('figure', { name: 'faker.seed()' }),
    ).toContainText('faker.seed(123)')
  })
})
