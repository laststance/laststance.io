import { describe, expect, test } from 'vitest'

import { getArticleMetadata } from './getArticleMetadata'

describe('article link previews', () => {
  test('keeps the whole title on the generated card when it contains # and &', () => {
    // Arrange
    const article = {
      title: 'JavaScript Weekly #778 & friends',
      author: 'Ryota Murakami',
      date: '2026-03-24',
      description: 'This week in JavaScript',
    }

    // Act
    const metadata = getArticleMetadata(article)

    // Assert
    expect(metadata).toEqual({
      title: 'JavaScript Weekly #778 & friends',
      description: 'This week in JavaScript',
      openGraph: {
        title: 'JavaScript Weekly #778 & friends',
        description: 'This week in JavaScript',
        images: ['/api/og?title=JavaScript%20Weekly%20%23778%20%26%20friends'],
      },
    })
  })

  test('shows the editorial image and its alt text instead of the generated card', () => {
    // Arrange
    const article = {
      title: 'Go To Definition for JSDoc',
      author: 'Ryota Murakami',
      date: '2026-07-01',
      description: 'Symbol jumps',
    }

    // Act
    const metadata = getArticleMetadata(article, {
      image: { src: '/jsdoc.png', width: 1200, height: 630 },
      alt: 'F12 jumps to the definition',
    })

    // Assert
    expect(metadata.openGraph?.images).toEqual([
      {
        url: '/jsdoc.png',
        width: 1200,
        height: 630,
        alt: 'F12 jumps to the definition',
      },
    ])
  })
})
