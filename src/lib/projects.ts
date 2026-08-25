import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import type { Post } from './posts';

export type Project = CollectionEntry<'projects'>;

/** Active work first, then most recently started. */
const STATUS_ORDER: Record<Project['data']['status'], number> = {
  active: 0,
  paused: 1,
  complete: 2,
};

/** Drafts are visible in `astro dev` and dropped from production builds. */
export async function getPublishedProjects(): Promise<Project[]> {
  const projects = await getCollection('projects', ({ data }) =>
    import.meta.env.PROD ? data.draft !== true : true,
  );

  return projects.sort((a, b) => {
    const byStatus =
      STATUS_ORDER[a.data.status] - STATUS_ORDER[b.data.status];
    if (byStatus !== 0) return byStatus;
    return b.data.started.valueOf() - a.data.started.valueOf();
  });
}

/**
 * Resolve a post's project reference, but only to a project that is actually
 * published.
 *
 * reference() guarantees the target exists; it does not know about drafts. A
 * published post pointing at a draft project would otherwise render a link to
 * a page that was never built. Returning undefined here makes the caller omit
 * the link instead.
 */
export async function resolveProject(post: Post): Promise<Project | undefined> {
  const ref = post.data.project;
  if (!ref) return undefined;

  const project = await getEntry(ref);

  if (!project) {
    // reference() validates the reference's *shape*. When the target is
    // missing, Astro logs an error and still exits 0 — a typo would deploy.
    // Throwing here is what actually turns it into a failed build.
    throw new Error(
      `Post "${post.id}" references project "${ref.id}", which does not exist ` +
        `in src/content/projects/. Check the spelling in its frontmatter.`,
    );
  }

  // A draft project is a different case: the reference is valid, the page just
  // isn't published yet, so omit the link rather than failing.
  if (import.meta.env.PROD && project.data.draft) return undefined;

  return project;
}

/** Log entries for one project, oldest first — a project reads as a timeline. */
export function postsForProject(posts: Post[], projectId: string): Post[] {
  return posts
    .filter((post) => post.data.project?.id === projectId)
    .sort((a, b) => a.data.date.valueOf() - b.data.date.valueOf());
}

/** id -> title, for labelling posts in a listing without a query per post. */
export async function projectTitleMap(): Promise<Map<string, string>> {
  const projects = await getPublishedProjects();
  return new Map(projects.map((p) => [p.id, p.data.title]));
}

export function statusLabel(status: Project['data']['status']): string {
  return { active: 'Active', paused: 'Paused', complete: 'Complete' }[status];
}
