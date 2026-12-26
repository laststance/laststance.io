import jsDocOgImage from '@/images/jsdoc-definition-og.png'
import { getArticleMetadata } from '@/lib/getArticleMetadata'

import Content, { article } from './content.mdx'

export const metadata = getArticleMetadata(article, {
  image: jsDocOgImage,
  alt: 'Go To Definition for JSDoc: F12 jumps from a JSDoc link in drawing.ts to its definition in queries.ts without an import.',
})

export default Content
