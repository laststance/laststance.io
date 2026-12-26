import { expect, test } from '@playwright/test'

test('every response tells browsers not to frame the site or guess content types', async ({
  request,
}) => {
  for (const path of ['/', '/articles/first-blog-post', '/feed.xml', '/v']) {
    // Act
    const headers = (await request.get(path)).headers()

    // Assert
    expect(headers['content-security-policy'], path).toContain(
      "frame-ancestors 'none'",
    )
    expect(headers['x-frame-options'], path).toBe('DENY')
    expect(headers['x-content-type-options'], path).toBe('nosniff')
    expect(headers['referrer-policy'], path).toBe(
      'strict-origin-when-cross-origin',
    )
  }
})

// `ready` matches content that a policy could block, so the check never runs too early.
const pagesWithDifferentContent = [
  { path: '/', content: 'photos', ready: 'main img' },
  { path: '/about', content: 'a portrait', ready: 'main img' },
  { path: '/projects', content: 'project logos', ready: 'main img' },
  {
    path: '/articles/100-English-with-Lucy',
    content: 'a YouTube embed',
    ready: 'iframe[src^="https://www.youtube.com/"]',
  },
  {
    path: '/articles/Go-To-Definition-for-JSDoc-Released',
    content: 'a video',
    ready: 'video',
  },
  {
    path: '/articles/Electron-Google-OAuth-with-Nextjs-16-App-Router-and-Clerk-v7',
    content: 'a Mermaid diagram',
    ready: 'button[aria-label="Open diagram in fullscreen viewer"] svg',
  },
  {
    path: '/articles/How-a-Program-Sees-and-Types-Into-a-Terminal-with-herdr',
    content: 'animated figures',
    ready: 'figure svg',
  },
]

for (const { path, content, ready } of pagesWithDifferentContent) {
  test(`the browser blocks nothing on a page with ${content}`, async ({
    page,
  }) => {
    // Arrange
    await page.addInitScript(() => {
      const blocked: string[] = []
      Object.assign(window, { blockedByPolicy: blocked })
      document.addEventListener('securitypolicyviolation', (event) => {
        blocked.push(`${event.effectiveDirective} ${event.blockedURI}`)
      })
    })

    // Act
    await page.goto(path)
    await expect(page.locator(ready).first()).toBeVisible()

    // Assert
    expect(await page.evaluate('window.blockedByPolicy')).toEqual([])
  })
}
