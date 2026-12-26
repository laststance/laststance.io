import { getArticleMetadata } from '@/lib/getArticleMetadata'

import Content, { article } from './content.mdx'

export const metadata = getArticleMetadata(article)

export default Content
