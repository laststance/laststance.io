import { expect, test } from '@playwright/test'

test('/privacy states the Google Limited Use terms and how to reach the owner', async ({
  page,
}) => {
  // Act
  await page.goto('/privacy')

  // Assert
  await expect(
    page.getByRole('heading', { level: 1, name: 'Privacy Policy' }),
  ).toBeVisible()
  await expect(
    page.getByText('including the Limited Use requirements'),
  ).toBeVisible()
  await expect(
    page.getByRole('link', { name: 'dojce1048@gmail.com' }),
  ).toHaveAttribute('href', 'mailto:dojce1048@gmail.com')
})
