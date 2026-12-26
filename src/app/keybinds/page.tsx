import { type Metadata } from 'next'

import { SimpleLayout } from '@/components/SimpleLayout'

import { KEYBIND_GROUPS } from './keybinds'
import KeybindsClient from './KeybindsClient'

const title = 'Keybinds'
export const metadata: Metadata = {
  title: title,
  description: 'My Editor Keybinds.',
  openGraph: {
    title,
    images: [`/api/og?title=${title}`],
  },
}

export default function Keybinds() {
  return (
    <SimpleLayout
      title="Keybinds"
      intro="My Raycast, Cursor, WebStorm, and Chrome shortcuts. I keep this page open as a cheat sheet. (macOS US keyboard layout)"
    >
      <KeybindsClient groups={KEYBIND_GROUPS} />
    </SimpleLayout>
  )
}
