import { NAV_LINKS, type NavLink } from '../consts';
import { getPublishedPosts } from './posts';
import { getPublishedProjects } from './projects';
import { now } from '../data/now';

/** /now has content when either field is non-empty. */
export function nowHasContent(): boolean {
  return now.intro.trim().length > 0 || now.items.length > 0;
}

export interface SiteState {
  hasPosts: boolean;
  hasProjects: boolean;
  hasNow: boolean;
}

/**
 * Which content-bearing sections actually have something in them.
 *
 * Uses the same published-only queries as the pages themselves, so a section
 * holding nothing but drafts counts as empty — which is the point: a project
 * that exists only as a draft should not put a Projects tab in the nav.
 */
export async function getSiteState(): Promise<SiteState> {
  const [posts, projects] = await Promise.all([
    getPublishedPosts(),
    getPublishedProjects(),
  ]);

  return {
    hasPosts: posts.length > 0,
    hasProjects: projects.length > 0,
    hasNow: nowHasContent(),
  };
}

/** Nav entries whose section has content. Links without `requires` always show. */
export async function getVisibleNavLinks(): Promise<NavLink[]> {
  const state = await getSiteState();
  return NAV_LINKS.filter((link) => !link.requires || state[link.requires]);
}
