import { expect, test } from '@playwright/test'

test.describe('Japanese browser with a cookie from the removed language switch', () => {
  test.use({ locale: 'ja-JP' })

  test.beforeEach(async ({ context, baseURL }) => {
    // The switch stored this cookie for one year, so visitors still send it.
    await context.addCookies([
      { name: 'NEXT_LOCALE', value: 'ja', url: baseURL },
    ])
  })

  test('gets the home page in English', async ({ page }) => {
    // Act
    await page.goto('/')

    // Assert
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await expect(
      page.getByRole('heading', {
        level: 1,
        name: 'Go Straightforward Web Application Development.',
      }),
    ).toBeVisible()
  })

  test('gets an article with a dot in its slug in English', async ({
    page,
  }) => {
    // Act
    await page.goto('/articles/update-eslint-config-ts-prefixer@v0.23.3')

    // Assert
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await expect(page.locator('article time')).toHaveText(
      /^[A-Z][a-z]+ \d{1,2}, \d{4}$/,
    )
  })
})

test('a missing article answers 404 with a way back home', async ({ page }) => {
  // Act
  const response = await page.goto('/articles/no-such-article')

  // Assert
  expect(response?.status()).toBe(404)
  await expect(
    page.getByRole('heading', { level: 1, name: 'Page not found' }),
  ).toBeVisible()
  await expect(page.getByRole('link', { name: 'Go back home' })).toBeVisible()
})
