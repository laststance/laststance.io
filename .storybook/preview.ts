import type { Preview } from '@storybook/nextjs-vite'
import '@/styles/global.css'

const preview: Preview = {
  parameters: {
    // The site uses the App Router: without this, usePathname() ignores nextjs.navigation.pathname.
    nextjs: { appDirectory: true },

    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    a11y: {
      // 'error' - fail CI on a11y violations
      // 'todo' - show a11y violations in the test UI only
      // 'off' - skip a11y checks entirely
      test: 'error',
    },
  },
}

export default preview
