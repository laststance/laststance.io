'use client'

import {
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentType,
  type ReactNode,
} from 'react'

/** Starts the download this far before the playground scrolls into view. */
const PRELOAD_MARGIN = '600px'

export type PlaygroundTemplate = 'react' | 'static'

export interface PlaygroundEditorProps {
  /** Sandpack path to source, such as `/App.js`. */
  files: Record<string, string>
  template: PlaygroundTemplate
  dependencies?: Record<string, string>
}

interface PlaygroundFrameProps extends PlaygroundEditorProps {
  title: string
  /** The same code, already highlighted by the server. */
  children: ReactNode
}

/**
 * The box around a {@link Playground}: shows the server's code blocks first and
 * swaps in {@link PlaygroundEditor} when the reader scrolls near.
 *
 * Articles without a playground never download the editor, and a reader who
 * stops earlier does not either. If the download fails, the code blocks stay.
 */
export function PlaygroundFrame({
  title,
  files,
  template,
  dependencies,
  children,
}: PlaygroundFrameProps): React.JSX.Element {
  const headingId = useId()
  const figureRef = useRef<HTMLElement>(null)
  const [Editor, setEditor] =
    useState<ComponentType<PlaygroundEditorProps> | null>(null)

  useEffect(() => {
    const figure = figureRef.current
    if (!figure) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        observer.disconnect()
        import('./PlaygroundEditor').then(
          (module) => setEditor(() => module.default),
          // For example offline, or a new deployment removed the file. lazy() would
          // replace the whole article with an error page here.
          () => undefined,
        )
      },
      { rootMargin: PRELOAD_MARGIN },
    )
    observer.observe(figure)
    return (): void => observer.disconnect()
  }, [])

  return (
    <figure
      ref={figureRef}
      aria-labelledby={headingId}
      className="not-prose my-8 overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900"
    >
      <figcaption
        id={headingId}
        className="border-b border-zinc-200 px-4 py-3 text-sm font-semibold text-zinc-900 dark:border-zinc-700 dark:text-zinc-100"
      >
        {title}
      </figcaption>
      {/* Fixed height: swapping the code for the editor must not move the article. */}
      <div className="h-140">
        {Editor ? (
          <Editor
            files={files}
            template={template}
            dependencies={dependencies}
          />
        ) : (
          <div className="h-full overflow-auto font-mono text-sm leading-relaxed text-zinc-800 dark:text-zinc-200 [&_pre]:p-4">
            {children}
          </div>
        )}
      </div>
    </figure>
  )
}
