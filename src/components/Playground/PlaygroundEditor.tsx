'use client'

import {
  SandpackCodeEditor,
  SandpackPreview,
  SandpackProvider,
  useSandpack,
} from '@codesandbox/sandpack-react'
import { useTheme } from 'next-themes'
import { useEffect, useMemo } from 'react'

import type { PlaygroundTemplate } from './PlaygroundFrame'
import { playgroundThemes } from './playgroundThemes'

interface PlaygroundEditorProps {
  files: Record<string, string>
  template: PlaygroundTemplate
  dependencies?: Record<string, string>
}

/**
 * The Sandpack half of {@link Playground}: code editor on top, live result below.
 *
 * A separate file so its download starts only when a reader scrolls near a
 * playground. Default export because `lazy()` needs one.
 *
 * @example
 * <PlaygroundEditor template="react" files={{ '/App.js': '…' }} />
 */
export default function PlaygroundEditor({
  files,
  template,
  dependencies,
}: PlaygroundEditorProps): React.JSX.Element {
  const { resolvedTheme } = useTheme()
  const paths = Object.keys(files)
  // Sandpack throws the reader's edits away when this object changes, so a theme switch must not recreate it.
  const customSetup = useMemo(() => ({ dependencies }), [dependencies])

  return (
    <SandpackProvider
      files={files}
      template={template}
      customSetup={customSetup}
      theme={playgroundThemes[resolvedTheme === 'dark' ? 'dark' : 'light']}
      options={{
        visibleFiles: paths,
        activeFile: paths[0],
        // PlaygroundFrame already waited until the reader came near.
        initMode: 'immediate',
        // RunOnce starts it instead.
        autorun: false,
      }}
      // 44px tabs, the smallest comfortable tap target. `!` because Sandpack's CSS is
      // outside the cascade layers and beats every normal utility class.
      className="h-full! [--sp-layout-headerHeight:44px]!"
    >
      <RunOnce />
      <div className="flex h-full flex-col">
        <div className="relative min-h-0 flex-1">
          <SandpackCodeEditor
            showTabs
            closableTabs={false}
            style={{ height: '100%' }}
          />
          <ResetButton />
        </div>
        {/* White in both themes: the previewed page brings its own colors. */}
        <SandpackPreview
          showOpenInCodeSandbox={false}
          showRefreshButton={false}
          className="border-t border-zinc-200 dark:border-zinc-700"
          style={{ height: 220, flex: 'none', background: 'white' }}
        />
      </div>
    </SandpackProvider>
  )
}

/**
 * Starts the bundler one tick after mount.
 *
 * With `autorun`, StrictMode mounts the preview twice in `pnpm dev` and the
 * loading screen waits for the first, discarded frame forever.
 */
function RunOnce(): null {
  const { runSandpack } = useSandpack().sandpack

  useEffect(() => {
    const timer = setTimeout(() => void runSandpack())
    return (): void => clearTimeout(timer)
    // runSandpack is a new function on every render; run only on mount.
  }, [])

  return null
}

/** Puts the original code back. Shown once the reader has changed something. */
function ResetButton(): React.JSX.Element | null {
  const { sandpack } = useSandpack()
  if (sandpack.editorState === 'pristine') return null

  return (
    <button
      type="button"
      onClick={() => sandpack.resetAllFiles()}
      className="absolute top-0 right-0 z-10 min-h-11 min-w-11 px-4 text-sm font-medium text-teal-700 hover:text-teal-800 focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:outline-none focus-visible:ring-inset dark:text-teal-400 dark:hover:text-teal-300"
    >
      Reset
    </button>
  )
}
