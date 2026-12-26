import { Children, isValidElement, type ReactNode } from 'react'

import { PlaygroundFrame, type PlaygroundTemplate } from './PlaygroundFrame'

/** Where each kind of code block goes. Both templates load `/styles.css` themselves or through a link. */
const PATH_BY_LANGUAGE: Record<string, string> = {
  css: '/styles.css',
  html: '/index.html',
  js: '/App.js',
  jsx: '/App.js',
}

interface PlaygroundProps {
  /** Names the example, above the code and for screen readers. */
  title: string
  /** Fenced code blocks, one per language. The first one is open at the start. */
  children: ReactNode
  /** `react` (default) runs a `jsx` block with React 19; `static` shows an `html` block. */
  template?: PlaygroundTemplate
  /** npm packages the code imports, as in package.json. */
  dependencies?: Record<string, string>
}

/**
 * Editable code with a live result, for articles.
 *
 * Every article can use it without an import. Authors wrap normal code blocks,
 * because Prettier breaks multi-line strings in MDX props but formats code blocks
 * well. The server renders those blocks as usual, so the code is readable without
 * JavaScript, and {@link PlaygroundFrame} turns them into an editor.
 *
 * @throws When a block has no language listed in {@link PATH_BY_LANGUAGE}, or two
 * blocks share one, so a mistake stops the build instead of reaching readers.
 * @example
 * ````mdx
 * <Playground title="A counter">
 *
 * ```jsx
 * export default function App() {
 *   return <p>Hi</p>
 * }
 * ```
 *
 * </Playground>
 * ````
 */
export function Playground({
  title,
  children,
  template = 'react',
  dependencies,
}: PlaygroundProps): React.JSX.Element {
  return (
    <PlaygroundFrame
      title={title}
      files={readCodeBlocks(children, title)}
      template={template}
      dependencies={dependencies}
    >
      {children}
    </PlaygroundFrame>
  )
}

/**
 * Turns the code blocks MDX hands to {@link Playground} into Sandpack files.
 *
 * @returns `{ '/App.js': 'export default …' }`, in the order the author wrote them.
 */
function readCodeBlocks(
  children: ReactNode,
  title: string,
): Record<string, string> {
  const files: Record<string, string> = {}
  for (const block of Children.toArray(children)) {
    // MDX renders a fence as <pre><code className="language-css">; the rest is whitespace.
    if (!isValidElement<{ children?: ReactNode }>(block)) continue
    const code = block.props.children
    if (!isValidElement<{ className?: string; children?: ReactNode }>(code)) {
      continue
    }
    const language = /language-(\w+)/.exec(code.props.className ?? '')?.[1]
    const path = language && PATH_BY_LANGUAGE[language]
    if (!path) {
      throw new Error(
        `Playground "${title}": use a ${Object.keys(PATH_BY_LANGUAGE).join(', ')} code block, not "${language ?? 'plain'}".`,
      )
    }
    if (path in files) {
      throw new Error(`Playground "${title}" has two blocks for ${path}.`)
    }
    files[path] = readText(code.props.children).trimEnd()
  }
  if (Object.keys(files).length === 0) {
    throw new Error(`Playground "${title}" has no code block.`)
  }
  return files
}

/** Joins the text of highlighted code, which arrives as nested token spans. */
function readText(node: ReactNode): string {
  return Children.toArray(node)
    .map((child) =>
      isValidElement<{ children?: ReactNode }>(child)
        ? readText(child.props.children)
        : String(child),
    )
    .join('')
}
