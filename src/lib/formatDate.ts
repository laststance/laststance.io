/**
 * Formats a calendar date for the article page and the article cards.
 * Dates are pinned to UTC so the build machine's timezone never moves one to the day before.
 *
 * @param dateString - ISO calendar date such as `'2024-01-01'`.
 * @returns `'January 1, 2024'`, or `'Invalid Date'` for input that does not parse.
 *
 * @example
 * ```ts
 * formatDate('2024-01-01') // 'January 1, 2024'
 * ```
 */
export function formatDate(dateString: string): string {
  return new Date(`${dateString}T00:00:00Z`).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
    year: 'numeric',
  })
}
