import type { SandpackTheme } from '@codesandbox/sandpack-react'

// The variables of prism.css, so code keeps its colors when the editor replaces the text.
const syntax: SandpackTheme['syntax'] = {
  plain: 'var(--syntax-text)',
  comment: 'var(--syntax-muted)',
  keyword: 'var(--syntax-keyword)',
  definition: 'var(--syntax-pink)',
  punctuation: 'var(--syntax-muted)',
  property: 'var(--syntax-text)',
  tag: 'var(--syntax-pink)',
  static: 'var(--syntax-unit)',
  string: 'var(--syntax-string)',
}

const font: SandpackTheme['font'] = {
  body: 'inherit',
  mono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
  size: '14px',
  lineHeight: '1.6',
}

/**
 * Sandpack themes in the site's zinc and teal, read by {@link PlaygroundEditor}.
 * Surfaces are hex because Sandpack computes light or dark from them.
 */
export const playgroundThemes: Record<'light' | 'dark', SandpackTheme> = {
  light: {
    colors: {
      surface1: '#fafafa', // zinc-50
      surface2: '#e4e4e7', // zinc-200
      surface3: '#f4f4f5', // zinc-100
      disabled: '#a1a1aa', // zinc-400
      base: '#27272a', // zinc-800
      clickable: '#52525b', // zinc-600
      hover: '#18181b', // zinc-900
      accent: '#0f766e', // teal-700
      error: '#b91c1c', // red-700
      errorSurface: '#fef2f2', // red-50
    },
    syntax,
    font,
  },
  dark: {
    colors: {
      surface1: '#18181b', // zinc-900
      surface2: '#3f3f46', // zinc-700
      surface3: '#27272a', // zinc-800
      disabled: '#71717a', // zinc-500
      base: '#e4e4e7', // zinc-200
      clickable: '#a1a1aa', // zinc-400
      hover: '#fafafa', // zinc-50
      accent: '#2dd4bf', // teal-400
      error: '#fca5a5', // red-300
      errorSurface: '#450a0a', // red-950
    },
    syntax,
    font,
  },
}
