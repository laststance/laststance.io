import { render, screen } from '@testing-library/react'
import type { ReactNode } from 'react'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'

import { Playground } from './Playground'

// Sandpack needs a real browser; this shows what the editor would open.
vi.mock('./PlaygroundEditor', () => ({
  default: ({ files }: { files: Record<string, string> }) => (
    <output>{JSON.stringify(files)}</output>
  ),
}))

/** Stands in for a reader who has scrolled to the playground. */
class VisibleObserver {
  constructor(private readonly callback: IntersectionObserverCallback) {}
  observe(): void {
    this.callback(
      [{ isIntersecting: true } as IntersectionObserverEntry],
      this as unknown as IntersectionObserver,
    )
  }
  disconnect(): void {}
}

/** The element MDX produces for a highlighted code block. */
function codeBlock(language: string, children: ReactNode): React.JSX.Element {
  return (
    <pre className={`language-${language}`}>
      <code className={`language-${language} code-highlight`}>{children}</code>
    </pre>
  )
}

beforeEach(() => {
  vi.stubGlobal('IntersectionObserver', VisibleObserver)
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('Playground', () => {
  test('opens the editor with exactly the code of the article, without highlight markup', async () => {
    // Arrange
    const css = codeBlock(
      'css',
      <>
        <span className="token selector">
          <span className="token attribute">[popover]</span>
        </span>
        {' {}\n'}
      </>,
    )
    const html = codeBlock('html', '<p>a & b</p>\n')

    // Act
    render(
      <Playground title="Demo" template="static">
        {css}
        {'\n'}
        {html}
      </Playground>,
    )

    // Assert
    expect(await screen.findByRole('status')).toHaveTextContent(
      '{"/styles.css":"[popover] {}","/index.html":"<p>a & b</p>"}',
    )
  })

  test('is announced by its title', () => {
    // Act
    render(<Playground title="A counter">{codeBlock('jsx', 'x')}</Playground>)

    // Assert
    expect(screen.getByRole('figure', { name: 'A counter' })).toBeVisible()
  })

  test.each([
    {
      mistake: 'a language it cannot run',
      children: codeBlock('python', 'print(1)'),
      message:
        'Playground "Demo": use a css, html, js, jsx code block, not "python".',
    },
    {
      mistake: 'two blocks for one file',
      children: [codeBlock('js', 'a'), codeBlock('jsx', 'b')].map(
        (block, i) => <div key={i}>{block.props.children}</div>,
      ),
      message: 'Playground "Demo" has two blocks for /App.js.',
    },
    {
      mistake: 'no code block',
      children: 'just text',
      message: 'Playground "Demo" has no code block.',
    },
  ])('stops the build on $mistake', ({ children, message }) => {
    // Arrange
    vi.spyOn(console, 'error').mockImplementation(() => undefined)

    // Act, Assert
    expect(() =>
      render(<Playground title="Demo">{children}</Playground>),
    ).toThrow(message)
  })
})
