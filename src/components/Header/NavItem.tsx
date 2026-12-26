'use client'

import clsx from 'clsx'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { ComponentProps } from 'react'

export const NavItem: React.FC<ComponentProps<typeof Link>> = ({
  children,
  href,
  ...rest
}) => {
  const isActive = usePathname() === href

  return (
    <li>
      <Link
        href={href}
        aria-current={isActive ? 'page' : undefined}
        className={clsx(
          'relative inline-flex min-h-11 items-center px-3 py-2 transition',
          isActive ? 'text-teal-700 dark:text-teal-400' : 'link-hover',
        )}
        {...rest}
      >
        {children}
        {isActive && (
          <span className="absolute inset-x-1 -bottom-px h-px bg-linear-to-r from-teal-500/0 via-teal-500/40 to-teal-500/0 dark:from-teal-400/0 dark:via-teal-400/40 dark:to-teal-400/0" />
        )}
      </Link>
    </li>
  )
}
