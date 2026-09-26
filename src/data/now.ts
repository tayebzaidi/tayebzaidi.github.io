/**
 * Content for /now.
 *
 * Leave `intro` empty and `items` empty and the page disappears: it drops out
 * of the nav, renders nothing, and asks search engines not to index it. Write
 * anything here and it comes back automatically. Same rule as Blog and
 * Projects — content decides whether the page exists.
 */
export const now = {
  /** Bump this when you revise the page. */
  updated: new Date('2026-08-25T00:00:00Z'),

  /** A sentence or two. Optional. */
  intro: '',

  /** Bullet points. Optional. */
  items: [] as string[],
};
