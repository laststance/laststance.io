'use client'

import { Fragment, type FC, type ReactNode } from 'react'

import Link from '../Link'
import { Button } from '../ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../ui/dialog'
import { ScrollArea } from '../ui/scroll-area'
import { Separator } from '../ui/separator'

interface Props {
  date: DateString
  li: ReactNode[]
}
const List: FC<Props> = ({ date, li }) => (
  <div className="mt-4">
    <Separator className="mb-4" />
    <h3 className="text-lg font-bold">{date}</h3>
    <ul className="mt-4 ml-6 list-disc text-base">
      {li.map((v, i) => (
        <li
          key={i}
          className="min-h-11 [&>a]:inline-flex [&>a]:min-h-11 [&>a]:items-center [&>a]:py-2"
        >
          {v}
        </li>
      ))}
    </ul>
  </div>
)

const WhatNew: FC = () => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          aria-label="Open What's New dialog"
          className="h-11 md:whitespace-nowrap"
        >
          What's New?
        </Button>
      </DialogTrigger>
      <DialogContent
        className="max-h-150 overflow-y-scroll sm:min-h-106.25 sm:max-w-106.25"
        aria-describedby="whats-new-description"
      >
        <DialogHeader>
          <DialogTitle>What's New?</DialogTitle>
          <p id="whats-new-description" className="sr-only">
            Latest updates and changes to the website
          </p>
        </DialogHeader>
        <ScrollArea
          className="mt-4 space-y-4"
          aria-label="What's new updates list"
        >
          <List
            date="2026-11-08"
            li={[
              'Update Keybinds: Format Document, Switch to Agents Window; drop Git Blame and multiCursorModifier',
            ]}
          />
          <List
            date="2026-02-14"
            li={[
              <DialogClose asChild key="discontinuing-complete">
                <Link href="/articles/Discontinuing-Complete-macOS-Autocomplete">
                  Discontinuing Complete: Per-App Coordinate Calculation
                </Link>
              </DialogClose>,
            ]}
          />
          <List
            date="2026-01-06"
            li={[
              <DialogClose asChild key="laststance-recap-december-2025">
                <Link href="/articles/laststance-recap-december-2025">
                  Laststance Recap: December 2025
                </Link>
              </DialogClose>,
            ]}
          />
          <List
            date="2025-12-31"
            li={[
              <DialogClose asChild key="projects-redesign">
                <Link href="/projects">
                  Add new projects to the Projects page
                </Link>
              </DialogClose>,
            ]}
          />
          <List
            date="2025-12-17"
            li={[
              <DialogClose asChild key="projects-redesign">
                <Link href="/projects">
                  🎨 Projects page redesign: Category-based layout with 9
                  categories
                </Link>
              </DialogClose>,
            ]}
          />
          <List
            date="2025-12-05"
            li={[
              <DialogClose asChild>
                <Link href="/articles/Laststance-Recap-November-2025">
                  Laststance Recap: November 2025
                </Link>
              </DialogClose>,
            ]}
          />
          <List
            date="2025-12-03"
            li={[
              <DialogClose asChild>
                <Link href="/uses">
                  📱 Updated MacBook Pro: Upgraded to M4 Max (16-core CPU,
                  40-core GPU, 64GB RAM)
                </Link>
              </DialogClose>,
            ]}
          />
          <List
            date="2025-11-15"
            li={[
              <DialogClose asChild>
                <Link href="/articles/Cursor-built-in-browser-tool-list">
                  Cursor built-in browser tool list
                </Link>
              </DialogClose>,
            ]}
          />
          <List
            date="2025-11-14"
            li={[
              <DialogClose asChild>
                <Link href="/articles/Understanding-CSS-fr-by-Reading-the-Original-Spec">
                  Understanding CSS fr by Reading the Original Spec
                </Link>
              </DialogClose>,
            ]}
          />
          <List date="2025-11-13" li={['Update Projects Page']} />
          <List
            date="2025-11-05"
            li={[
              <DialogClose asChild>
                <Link href="/articles/-eslint-config-ts-prefixer-v410-Released">
                  🎉 eslint-config-ts-prefixer v4.1.0 released!
                </Link>
              </DialogClose>,
            ]}
          />
          <List
            date="2025-10-07"
            li={['Update Keybinds: Add Chrome, Raindrop and IDE shortcuts']}
          />
          <List
            date="2025-06-08"
            li={[
              <DialogClose asChild>
                <Link href="/articles/What-is-the-difference-between-position-fixed-and-sticky">
                  Interactive Demo: Position Fixed vs Sticky
                </Link>
              </DialogClose>,
              <DialogClose asChild>
                <Link href="/articles/major-shadcn-ui-registry-libraries">
                  Major Libraries Available in shadcn/ui Registry
                </Link>
              </DialogClose>,
            ]}
          />
          <List
            date="2025-05-28"
            li={[
              <DialogClose asChild>
                <Link href="/articles/How-to-use-fakerseed">
                  "How to use faker.seed()"
                </Link>
              </DialogClose>,
            ]}
          />
          <List date="2025-05-23" li={['Update Keybinds Style']} />
          <List
            date="2025-05-08"
            li={[
              <DialogClose asChild>
                <Link href="/articles/Ive-just-released-git-gpt-commit-v090">
                  "I've just released git-gpt-commit v0.9.0! 🎉"
                </Link>
              </DialogClose>,
            ]}
          />
          <List
            date="2025-05-01"
            li={[
              <DialogClose asChild>
                <Link href="/articles/I-created-Redux-Front-Page">
                  I created Redux Front Page
                </Link>
              </DialogClose>,
            ]}
          />
          <List date="2024-08-17" li={['Update Uses page']} />
          <List date="2024-07-28" li={['Update Keybinds']} />
          <List date="2024-07-27" li={['Increase Github Feed record']} />
          <List
            date="2024-05-22"
            li={[
              <DialogClose asChild>
                <Link href="/articles/react-hook-form-examples">
                  react-hook-form-offic-examples
                </Link>
              </DialogClose>,
            ]}
          />
          <List
            date="2024-02-24"
            li={['Keybind: VSCode Open Keybinding.json']}
          />
          <List
            date="2024-01-29"
            li={[
              <DialogClose asChild>
                <Link href="/articles/Wanna-be-indie-hacker-an-ordinary-person">
                  Wanna be indie hacker an ordinary person.
                </Link>
              </DialogClose>,
            ]}
          />
          <List
            date="2024-01-18"
            li={[
              <DialogClose asChild>
                <Link href="/articles/just-2024-list">Just 2024 list</Link>
              </DialogClose>,
            ]}
          />
          <List
            date="2023-12-18"
            li={['Keybinds: update selection commands']}
          />
          <List
            date="2023-11-20"
            li={[
              <Fragment key="article-trying-less-energy-coding">
                add article:{' '}
                <DialogClose asChild>
                  <Link href="/articles/Trying-less-energy-coding">
                    Trying less energy coding
                  </Link>
                </DialogClose>
              </Fragment>,
            ]}
          />
          <List
            date="2023-11-05"
            li={[
              'projects: fix prettier-husky-lint-staged-installer broken link',
            ]}
          />
          <List
            date="2023-10-29"
            li={[
              <Fragment key="post-eslint-plugin-dropped">
                add post{' '}
                <DialogClose asChild>
                  <Link href="/articles/dropped-eslint-plugin-sort-keys-custom-order-from-eslint-config-ts-prefixerv1120">
                    Dropped eslint-plugin-sort-keys-custom-order from
                    eslint-config-ts-prefixer@v1.12.0
                  </Link>
                </DialogClose>
              </Fragment>,
            ]}
          />
          <List
            date="2023-10-25"
            li={[
              'Update "Go to symbol" keybind to "CMD + Shift + O"',
              'Remove incorrect keybinds',
            ]}
          />
          <List
            date="2023-10-24"
            li={['Fix broken blog post body style.', 'Add og image']}
          />
          <List
            date="2023-10-17"
            li={['Add Laststance.io and Dotfiles in Projects.']}
          />
          <List date="2023-10-16" li={['Fix Keybinds page typography.']} />
          <List
            date="2023-10-07"
            li={[
              "Add What's New?",
              'Change shacdn "baseColor": "zinc"',
              'Fix GithubFeed Style',
              'Add 8icon Credit at Projects page',
            ]}
          />
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}

export default WhatNew
