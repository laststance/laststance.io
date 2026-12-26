import { render, screen, within } from '@testing-library/react'
import { describe, expect, test } from 'vitest'

import { KEYBIND_GROUPS } from './keybinds'
import KeybindsClient from './KeybindsClient'

describe('keybinds cheat sheet', () => {
  test('keeps the #anchors of every section, so shared links still scroll to the right place', () => {
    // Arrange
    const { container } = render(<KeybindsClient groups={KEYBIND_GROUPS} />)

    // Act
    const anchors = [...container.querySelectorAll('h2[id], h3[id]')].map(
      (heading) => heading.id,
    )
    const hrefs = [...container.querySelectorAll('h2 a, h3 a')].map((link) =>
      link.getAttribute('href'),
    )

    // Assert
    expect(anchors).toEqual([
      'raycast',
      'chrome',
      'editor',
      'move-cursor',
      'selection',
      'scroll',
      'code-edit',
      'find',
      'split-editor-window',
      'code-jump',
      'intellisense',
      'file-explorer',
      'ide-feature',
      'ai',
      'multiple-cursor',
    ])
    expect(hrefs).toEqual(anchors.map((id) => `#${id}`))
    expect(screen.getByRole('link', { name: 'Move Cursor' })).toHaveAttribute(
      'href',
      '#move-cursor',
    )
  })

  test('shows each shortcut next to its action, one key cap per key', () => {
    // Arrange
    render(<KeybindsClient groups={KEYBIND_GROUPS} />)
    const chromeTable = screen.getByRole('table', { name: 'Chrome shortcuts' })

    // Act
    const row = within(chromeTable).getByRole('row', { name: /Duplicate tab/ })

    // Assert
    expect(within(row).getByLabelText('Keyboard key: CMD')).toBeVisible()
    expect(within(row).getByLabelText('Keyboard key: D')).toBeVisible()
  })
})
