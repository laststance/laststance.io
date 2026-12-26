import { KBD } from '@/components/KBD'
import { Text } from '@/components/ui/primitives'

import type { KeybindGroup, KeybindRow } from './keybinds'

/**
 * Shows an action and its keys without forcing the page wider on small screens.
 * Called by {@link KeybindTable} for each shortcut.
 * @example
 * renderKeybindRow({ action: 'Copy', keys: 'CMD C' })
 */
const renderKeybindRow = (row: KeybindRow) => (
  <tr
    key={row.action}
    className="border-b border-zinc-200 dark:border-zinc-800"
  >
    <th
      scope="row"
      className="w-3/5 py-3 pr-4 text-left align-top text-sm leading-6 font-normal wrap-anywhere text-zinc-700 sm:text-base dark:text-zinc-300"
    >
      {row.action}
    </th>
    <td className="py-3 align-top">
      <div className="flex flex-wrap gap-1.5">
        {row.keys.split(' ').map((key, index) => (
          <KBD key={index} keyName={key} variant="small" />
        ))}
      </div>
    </td>
  </tr>
)

/**
 * Gives each keybind group a named table with a fixed, wrapping column layout.
 * Used for both top-level and Editor shortcut groups.
 * @example
 * <KeybindTable label="Chrome" rows={[{ action: 'Duplicate tab', keys: 'CMD D' }]} />
 */
function KeybindTable({
  label,
  rows,
}: {
  label: string
  rows: readonly KeybindRow[]
}) {
  return (
    <table
      aria-label={`${label} shortcuts`}
      className="w-full table-fixed border-collapse"
    >
      <tbody>{rows.map(renderKeybindRow)}</tbody>
    </table>
  )
}

/**
 * The keybinds page renders it with {@link KEYBIND_GROUPS}. Each heading links to
 * its own anchor so a visitor can share one section.
 *
 * @example
 * ```tsx
 * <KeybindsClient groups={KEYBIND_GROUPS} />
 * ```
 */
export default function KeybindsClient({
  groups,
}: {
  groups: readonly KeybindGroup[]
}) {
  return (
    <div className="content-column section-stack">
      {groups.map((group) => (
        <section key={group.id} aria-labelledby={group.id}>
          <Text as="h2" variant="h2" id={group.id} className="mb-6 scroll-mt-8">
            <a
              href={`#${group.id}`}
              className="hover:text-teal-700 dark:hover:text-teal-400"
            >
              {group.label}
            </a>
          </Text>
          {group.rows.length > 0 && (
            <KeybindTable label={group.label} rows={group.rows} />
          )}
          <div className="space-y-8">
            {group.subgroups.map((subgroup) => (
              <section key={subgroup.id} aria-labelledby={subgroup.id}>
                <Text
                  as="h3"
                  variant="h3"
                  id={subgroup.id}
                  className="mb-3 scroll-mt-8"
                >
                  <a
                    href={`#${subgroup.id}`}
                    className="hover:text-teal-700 dark:hover:text-teal-400"
                  >
                    {subgroup.label}
                  </a>
                </Text>
                <KeybindTable label={subgroup.label} rows={subgroup.rows} />
              </section>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
