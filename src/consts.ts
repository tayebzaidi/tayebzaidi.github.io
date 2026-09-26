/** Site-wide constants. Edit these once; every page reads from here. */

import { profile } from './data/cv';

export const SITE_TITLE = profile.name;
/** Site-wide meta description and OpenGraph default, from the CV data file. */
export const SITE_DESCRIPTION = profile.tagline;
export const SITE_AUTHOR = profile.name;

export interface NavLink {
  href: string;
  label: string;
  /**
   * Only show this link when the named section has content. Omit for links
   * that should always appear.
   */
  requires?: 'hasPosts' | 'hasProjects' | 'hasNow';
}

/** Shown in the header. Order matters. */
export const NAV_LINKS: NavLink[] = [
  { href: '/', label: 'Home' },
  { href: '/blog/', label: 'Blog', requires: 'hasPosts' },
  { href: '/projects/', label: 'Projects', requires: 'hasProjects' },
  { href: '/cv/', label: 'CV' },
  { href: '/now/', label: 'Now', requires: 'hasNow' },
];
