import type { Metadata } from 'next'
import type { StaticImageData } from 'next/image'

import type { ArticleMetadata } from './articles'

/**
 * Builds the title, description and OG card for one article route, so every
 * `src/app/articles/<slug>/page.tsx` shares one shape. Next reads the result as
 * the page's `metadata` export.
 *
 * @param article - The `article` object exported by the route's `content.mdx`.
 * @param artwork - Editorial image that replaces the generated `/api/og` card.
 * @returns Metadata that Next merges with the layout's `%s - Laststance.io` template.
 *
 * @example
 * ```ts
 * export const metadata = getArticleMetadata(article)
 * ```
 */
export function getArticleMetadata(
  { title, description }: ArticleMetadata,
  artwork?: { image: StaticImageData; alt: string },
): Metadata {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: artwork
        ? [
            {
              url: artwork.image.src,
              width: artwork.image.width,
              height: artwork.image.height,
              alt: artwork.alt,
            },
          ]
        : [`/api/og?title=${encodeURIComponent(title)}`],
    },
  }
}
