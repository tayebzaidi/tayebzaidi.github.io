/** Site-wide constants. Edit these once; every page reads from here. */

import { profile } from './data/cv';

export const SITE_TITLE = profile.name;
/** Site-wide meta description and OpenGraph default, from the CV data file. */
export const SITE_DESCRIPTION = profile.tagline;
export const SITE_AUTHOR = profile.name;

/** Shown in the header. Order matters. */
export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/blog/', label: 'Blog' },
  { href: '/projects/', label: 'Projects' },
  { href: '/cv/', label: 'CV' },
  { href: '/now/', label: 'Now' },
] as const;
