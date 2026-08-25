/**
 * Rendering helpers for /cv.
 *
 * All presentation logic lives here so that src/data/cv.ts stays pure data and
 * src/pages/cv.astro stays close to pure markup. Nothing here mutates the data.
 */

/** "Sept" rather than "Sep" — matches the spelling used on the PDF CV. */
const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'June',
  'July', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec',
] as const;

export interface DatePoint {
  /** Human-readable label, e.g. "Sept 2022" or "Present". */
  text: string;
  /** Machine-readable value for <time datetime>, absent when there isn't one. */
  datetime?: string;
}

/**
 * Turn a "YYYY-MM" string into a display/​machine pair. "present" (in any
 * casing) becomes "Present" with no datetime, since there is nothing valid to
 * put in the attribute. Unrecognised strings pass through untouched rather
 * than throwing — a CV should still render if a date is typed oddly.
 */
export function parseDatePoint(value: string): DatePoint {
  if (!value) return { text: '' };
  if (value.toLowerCase() === 'present') return { text: 'Present' };

  const match = /^(\d{4})-(\d{2})$/.exec(value);
  if (!match) return { text: value };

  const monthIndex = Number(match[2]) - 1;
  const month = MONTHS[monthIndex];
  if (!month) return { text: value };

  return { text: `${month} ${match[1]}`, datetime: value };
}

/** Both ends of a date range, ready for the template to emit as <time>s. */
export function dateRange(start: string, end: string) {
  return { start: parseDatePoint(start), end: parseDatePoint(end) };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * Bold this author's name inside a plain author string, at render time.
 *
 * Matches "Zaidi T" and "Zaidi TA". Everything is HTML-escaped first, so the
 * only markup in the result is the <strong> tags we add — safe for set:html.
 */
export function highlightAuthor(authors: string): string {
  return authors
    .split(/(Zaidi\s+T[A-Z]*)/g)
    .map((part, index) =>
      // Odd indices are the captured matches; even indices are the text between.
      index % 2 === 1
        ? `<strong>${escapeHtml(part)}</strong>`
        : escapeHtml(part),
    )
    .join('');
}

/** Shape common to every publication list, tolerating the fields each omits. */
export interface Publication {
  authors: string;
  title: string;
  venue: string;
  year?: number | null;
  url?: string;
  note?: string;
}

/** Newest first. Entries without a year (e.g. under review) sort to the top. */
export function byYearDesc(a: Publication, b: Publication): number {
  if (a.year == null && b.year == null) return 0;
  if (a.year == null) return -1;
  if (b.year == null) return 1;
  return b.year - a.year;
}

/** Non-empty string check that also narrows the type for the template. */
export function present(value: string | null | undefined): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}
