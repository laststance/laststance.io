import { promises as fs } from 'node:fs'

import { intro, isCancel, outro, spinner, text } from '@clack/prompts'

intro('Create a blog post')

/**
 * Collects one required field. A cancellation ends the CLI before it creates the
 * article directory.
 * @example
 * const title = await readField('Title')
 */
async function readField(label) {
  const value = await text({
    message: label,
    validate: (input) => (input?.trim() ? undefined : `${label} is required`),
  })
  if (isCancel(value)) process.exit(0)
  return value.trim()
}

const title = await readField('Title')
const description = await readField('Description')

const published_at = () => {
  const date = new Date()
  const options = { timeZone: 'Asia/Tokyo', hour12: false }

  const localISOTime = new Date(date.toLocaleString(options)).toISOString()
  return localISOTime.slice(0, 10)
}

const mdxTemplate = `import { ArticleLayout } from '@/components/ArticleLayout'

export const article = {
  author: 'Ryota Murakami',
  title: ${JSON.stringify(title)},
  date: '${published_at()}',
  description: ${JSON.stringify(description)},
}

export default (props) => <ArticleLayout article={article} {...props} />
`

const pageTsxTemplate = `import { getArticleMetadata } from '@/lib/getArticleMetadata'

import Content, { article } from './content.mdx'

export const metadata = getArticleMetadata(article)

export default Content
`

const wordList = title.split(' ')
const folderName = wordList.length === 1 ? title : wordList.join('-')

const folderPath = `./src/app/articles/${folderName.replace(/[^\w|-]/g, '')}`

const s = spinner()
s.start('processing...')

await fs.mkdir(folderPath)
await fs.writeFile(`${folderPath}/content.mdx`, mdxTemplate)
await fs.writeFile(`${folderPath}/page.tsx`, pageTsxTemplate)
s.stop('processing...')

outro(`${folderPath} generated!✅`)
