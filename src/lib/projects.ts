import { type StaticImageData } from 'next/image'

import chromeLogo from '@/images/logos/icons8-chrome-48.png'
import electronLogo from '@/images/logos/icons8-electron-48.png'
import git from '@/images/logos/icons8-git-48.png'
import macosLogo from '@/images/logos/icons8-macos-48.png'
import nextLogo from '@/images/logos/icons8-nextjs-48.png'
import npmLogo from '@/images/logos/icons8-npm-48.png'
import reactLogo from '@/images/logos/icons8-react-a-javascript-library-for-building-user-interfaces-32.png'
import reduxLogo from '@/images/logos/icons8-redux-48.png'
import shellLogo from '@/images/logos/icons8-shell-40.png'
import tailwindLogo from '@/images/logos/icons8-tailwindcss-48.png'
import viteLogo from '@/images/logos/icons8-vite-48.png'
import vscodeLogo from '@/images/logos/icons8-vscode-48.png'

/**
 * Author-decided status metadata for featured projects.
 * Fixed 5 values — see DESIGN.md §7 (Status Label Vocabulary).
 *
 * - `Active`     — the one project receiving daily polish
 * - `Daily tool` — battle-tested, used in author's own workflow
 * - `Experiment` — proving an idea, may pivot or stop
 * - `Maintained` — stable, bug fixes only, no new features planned
 * - `Paused`     — deliberately on hold, not deprecated
 */
export type ProjectStatus =
  'Active' | 'Daily tool' | 'Experiment' | 'Maintained' | 'Paused'

/**
 * Project metadata shared by the full list and Home selections.
 * No status label (Archive projects are intentionally label-less per design).
 */
export type ArchiveProject = {
  name: string
  description: string
  category: string
  href: string
  logo: StaticImageData
}

/**
 * Featured project with retained status metadata.
 * The site shows the project purpose instead of a status label.
 */
export type FeaturedProject = ArchiveProject & {
  status: ProjectStatus
}

/**
 * Featured projects in the author-selected display order.
 * Order is intentional (author-curated importance), NOT alphabetical.
 *
 * Updated 2026-05-17 (Phase 3 Step 0 worksheet — Preset A: recent-skewed).
 */
export const FEATURED_PROJECTS: readonly FeaturedProject[] = [
  {
    name: 'Skills Desktop',
    description:
      'Visualize installed Skills and symlink status across AI agents. GUI for managing skills with 21 AI agents support and 26 themes.',
    category: 'Desktop App',
    href: 'https://skills-desktop.vercel.app/',
    logo: electronLogo,
    status: 'Active',
  },
  {
    name: 'Go To Definition for JSDoc',
    description:
      'Jump from JSDoc {@link SymbolName} references to TypeScript workspace symbols without adding throwaway imports for navigation.',
    category: 'VS Code Extension',
    href: 'https://github.com/laststance/go-to-definition-for-jsdoc',
    logo: vscodeLogo,
    status: 'Active',
  },
  {
    name: 'Deep Trace Navigation',
    description:
      'Replay deep-trace Markdown tables as native VS Code editor navigation steps. Bundles the /deep-trace agent skill that writes them.',
    category: 'VS Code Extension',
    href: 'https://marketplace.visualstudio.com/items?itemName=laststance.deep-trace-navigation',
    logo: vscodeLogo,
    status: 'Active',
  },
  {
    name: 'Debug MCP Bridge',
    description:
      'Let AI agents control the VS Code debugger. Set breakpoints, step, and inspect runtime state over a local HTTP bridge or MCP.',
    category: 'VS Code Extension',
    href: 'https://marketplace.visualstudio.com/items?itemName=laststance.vscode-debug-mcp-bridge',
    logo: vscodeLogo,
    status: 'Active',
  },
  {
    name: 'Pandabrew',
    description:
      'Homebrew for the apps you build yourself. Publish a build to your own private GitHub repository and install it on every Mac you own with one command.',
    category: 'Developer Tool',
    href: 'https://pandabrew.laststance.io/',
    logo: macosLogo,
    status: 'Active',
  },
  {
    name: 'v',
    description:
      'Side-by-side shells in a single Terminal.app tab. Run v at a prompt to open two independent shells in the current directory.',
    category: 'Developer Tool',
    href: 'https://github.com/laststance/v',
    logo: shellLogo,
    status: 'Active',
  },
  {
    name: 'Tailwind CSS Canonical Classes',
    description:
      'Automatically convert non-canonical Tailwind CSS v4 classes to their canonical equivalents. Prettier plugin, CLI, and core library.',
    category: 'NPM Package',
    href: 'https://github.com/laststance/tailwindcss-canonical-classes-monrepo',
    logo: tailwindLogo,
    status: 'Active',
  },
  {
    name: '@laststance/redux-storage-middleware',
    description:
      'SSR-safe Redux Toolkit middleware for localStorage persistence with selective slice hydration and performance optimization.',
    category: 'NPM Package',
    href: 'https://github.com/laststance/redux-strorage-middeware',
    logo: reduxLogo,
    status: 'Maintained',
  },
  {
    name: 'happy-dom-extended',
    description:
      'Jest and Vitest environments for browser tests in Node.js. Happy DOM with real 2D Canvas rendering, dedicated Workers, and more working Web APIs.',
    category: 'NPM Package',
    href: 'https://github.com/laststance/happy-dom-extended',
    logo: npmLogo,
    status: 'Active',
  },
  {
    name: 'GitBox',
    description:
      'A web application for managing GitHub repositories in Kanban board format. Organize your repos visually and boost productivity.',
    category: 'Web App',
    href: 'https://gitbox-laststance.vercel.app/',
    logo: git,
    status: 'Daily tool',
  },
  {
    name: 'Geek Infiltration',
    description:
      'GitHub activity timeline and release feed for the developers you follow and the repositories you star.',
    category: 'Web App',
    href: 'https://geek-infiltration.vercel.app/',
    logo: reactLogo,
    status: 'Active',
  },
  {
    name: 'React Web Dev Wiki',
    description:
      'A field guide to React libraries and developer tools, organized by what you want to build. See where each library fits and when to choose another.',
    category: 'Web App',
    href: 'https://react-web-dev-wiki.vercel.app/',
    logo: reactLogo,
    status: 'Active',
  },
  {
    name: 'react-lightbox',
    description:
      'A flexible and accessible React lightbox component for displaying images with keyboard navigation and touch support.',
    category: 'React Library',
    href: 'https://github.com/laststance/react-lightbox',
    logo: reactLogo,
    status: 'Maintained',
  },
  {
    name: 'react-flow-scrollbar',
    description:
      'Viewport-synced custom scrollbars and zoom-aware bounded panning for React Flow / @xyflow/react v12.',
    category: 'React Library',
    href: 'https://github.com/laststance/react-flow-scrollbar',
    logo: reactLogo,
    status: 'Active',
  },
  {
    name: 'eslint-config-ts-prefixer',
    description:
      'Opinionated ESLint config with meaningful runtime rules and beautiful formatters.',
    category: 'NPM Package',
    href: 'https://github.com/laststance/eslint-config-ts-prefixer',
    logo: npmLogo,
    status: 'Active',
  },
]

/**
 * Archive — alphabetical (case-insensitive) for predictable scanning.
 * No author-curated order, no status labels — pure reference list.
 */
export const ARCHIVE_PROJECTS: readonly ArchiveProject[] = [
  {
    name: '@laststance/react-next-eslint-plugin',
    description:
      'A collection of ESLint plugins for React and Next.js. Enforce best practices automatically.',
    category: 'NPM Package',
    href: 'https://github.com/laststance/react-next-eslint-plugin',
    logo: npmLogo,
  },
  {
    name: 'Clean URL',
    description:
      'Remove tracking parameters from URLs automatically, protecting your privacy while browsing.',
    category: 'Chrome Extension',
    href: 'https://chromewebstore.google.com/detail/clean-url/konddpmmdjghlicegcfdjehalocbkmpl',
    logo: chromeLogo,
  },
  {
    name: 'Coffee Timer',
    description:
      'Simple timer PWA for coffee breaks with push notifications and customizable sounds.',
    category: 'Web App',
    href: 'https://github.com/laststance/coffee-timer',
    logo: nextLogo,
  },
  {
    name: 'Create React App Vite',
    description:
      'Simple CRA-style Vite template. Familiar structure, modern tooling.',
    category: 'Template',
    href: 'https://github.com/laststance/create-react-app-vite',
    logo: viteLogo,
  },
  {
    name: 'do-i-need-umbrella',
    description:
      'Weather-based decision helper. Simple answer to a daily question.',
    category: 'Web App',
    href: 'https://github.com/laststance/do-i-need-an-umbrella',
    logo: reactLogo,
  },
  {
    name: 'dotfiles',
    description:
      'Personal Mac OS X setup manual. Reproducible development environment.',
    category: 'Developer Tool',
    href: 'https://github.com/ryota-murakami/dotfiles',
    logo: shellLogo,
  },
  {
    name: 'git-commit-gpt',
    description:
      "AI-powered Git extension that generates commit messages using OpenAI's GPT models.",
    category: 'NPM Package',
    href: 'https://github.com/laststance/git-commit-gpt',
    logo: npmLogo,
  },
  {
    name: 'next-msw-integration',
    description:
      'Next.js 16 + MSW integration demo. Mock Service Worker setup for browser and server environments.',
    category: 'Template',
    href: 'https://github.com/laststance/next-msw-integration',
    logo: nextLogo,
  },
  {
    name: 'npm-publish-tool',
    description:
      'Streamlined tool for publishing npm packages with version management.',
    category: 'NPM Package',
    href: 'https://github.com/laststance/npm-publish-tool',
    logo: npmLogo,
  },
  {
    name: 'nsx',
    description:
      'Personal tech resource logger. Curate and revisit valuable reads.',
    category: 'Web App',
    href: 'https://github.com/laststance/nsx',
    logo: reactLogo,
  },
  {
    name: 'prettier-husky-lint-staged-installer',
    description:
      'One command to set up Prettier formatting on staged files at pre-commit.',
    category: 'NPM Package',
    href: 'https://github.com/laststance/prettier-husky-lint-staged-installer',
    logo: npmLogo,
  },
  {
    name: 'React TypeScript TodoMVC 2022',
    description: 'Modern TodoMVC implementation. Clean code, modern patterns.',
    category: 'Template',
    href: 'https://github.com/laststance/react-typescript-todomvc-2022',
    logo: reactLogo,
  },
  {
    name: 'signage',
    description:
      'Dark self screen saver app for cooldown brain. Minimal distraction, maximum focus.',
    category: 'macOS App',
    href: 'https://github.com/laststance/signage',
    logo: macosLogo,
  },
  {
    name: 'vite-rtk-query',
    description:
      'Vite template for React + TypeScript + Redux Toolkit with RTK Query.',
    category: 'Template',
    href: 'https://github.com/laststance/vite-rtk-query',
    logo: reduxLogo,
  },
]

/** Site display choices. Hidden names stay in the source data for later reuse. */
export const PROJECT_DISPLAY = {
  hiddenNames: [
    '@laststance/react-next-eslint-plugin',
    'Clean URL',
    'Coffee Timer',
    'Create React App Vite',
    'do-i-need-umbrella',
    'dotfiles',
    'git-commit-gpt',
    'next-msw-integration',
    'npm-publish-tool',
    'nsx',
    'prettier-husky-lint-staged-installer',
    'React TypeScript TodoMVC 2022',
    'signage',
    'vite-rtk-query',
  ] as readonly string[],
}

/**
 * Selects visible projects from the shared publication setting.
 * Called when the Projects page renders; source records and status values stay intact.
 * @example
 * const { featured, stable } = getPublishedProjects()
 */
export function getPublishedProjects(display = PROJECT_DISPLAY) {
  const featured = FEATURED_PROJECTS.filter(
    (project) => !display.hiddenNames.includes(project.name),
  )
  const stable = ARCHIVE_PROJECTS.filter(
    (project) => !display.hiddenNames.includes(project.name),
  )
  return { featured, stable }
}
