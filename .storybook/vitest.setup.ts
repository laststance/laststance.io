import { beforeEach } from 'vitest'
import { commands } from 'vitest/browser'

// `@storybook/addon-vitest` applies the annotations of preview.tsx and of the addons in main.ts itself.
beforeEach(async () => {
  await commands.resetPointer()
})

declare module 'vitest/browser' {
  interface BrowserCommands {
    resetPointer: () => Promise<void>
  }
}
