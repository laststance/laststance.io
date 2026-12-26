import { Analytics } from '@vercel/analytics/react'
import { type Metadata } from 'next'

import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { HydrationFix } from '@/components/HydrationFix'
import { SITE_URL } from '@/lib/siteUrl'

import { ProvidersClient } from './providers.client'

import '@/styles/global.css'

export const metadata: Metadata = {
  title: {
    default: 'Laststance.io',
    template: '%s - Laststance.io',
  },
  alternates: {
    canonical: '/',
    types: {
      'application/rss+xml': `${SITE_URL}/feed.xml`,
    },
  },
  description: 'An independent OSS organization for coding projects.',
  metadataBase: new URL('https://laststance.io/'),
  openGraph: {
    title: 'Laststance.io',
    description: 'An independent OSS organization for coding projects.',
    images: [`/api/og?title=Laststance.io`],
  },
  twitter: {
    card: 'summary_large_image',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="antialiased" suppressHydrationWarning>
      <head>
        <meta name="view-transition" content="same-origin" />
      </head>
      <body
        className="flex min-h-full bg-zinc-50 dark:bg-black"
        suppressHydrationWarning
      >
        <HydrationFix />
        <ProvidersClient>
          <div className="flex w-full">
            <BackGround />
            <div className="relative flex w-full flex-col">
              <Header />
              <main className="flex-auto">{children}</main>
              <Footer />
            </div>
          </div>
        </ProvidersClient>
        <Analytics />
      </body>
    </html>
  )
}

/**
 * 📐 BackGround
 * Decorative background layer for the whole page, rendered by the root layout.
 * Fixed to the viewport and painted under the content.
 * Has its own fill and border in light and dark mode.
 */
function BackGround() {
  // fixed + inset-0: pinned to the whole viewport.
  // It comes before the content in source order,
  // so it paints behind the content without a z-index.
  return (
    <div className="max-xs:w-screen fixed inset-0 flex justify-center sm:px-8">
      {/* max-w-7xl: matches the content area's max width */}
      <div className="flex w-full max-w-7xl lg:px-8">
        {/* The visible card: white in light mode, zinc-900 in dark */}
        {/* ring-1: thin border that marks the card's edge */}
        <div className="w-full bg-white ring-1 ring-zinc-100 dark:bg-zinc-900 dark:ring-zinc-300/20"></div>
      </div>
    </div>
  )
}
