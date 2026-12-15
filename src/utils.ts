/** Small shared helpers. */

/** "December 14, 2026" — UTC so the date never shifts with the build
 *  machine's timezone. */
export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
