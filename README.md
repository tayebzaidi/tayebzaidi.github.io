# tayebzaidi.com

Personal site. [Astro](https://astro.build) + TypeScript, plain CSS, content in
Markdown. No JavaScript ships to the browser, no analytics, no external fonts.

Built to [tayebzaidi.com](https://tayebzaidi.com) from `main` by GitHub Actions.

## Running it locally

Requires **Node 22.12 or newer** (Astro 7 refuses to start on anything older).

Node lives in `~/.local/node` on this machine and is not on `PATH` by default.
Add it once:

```bash
echo 'export PATH="$HOME/.local/node/bin:$PATH"' >> ~/.bashrc
source ~/.bashrc
node --version   # should print v22.x
```

Then:

```bash
npm install      # first time only
npm run dev      # http://localhost:4321 — live reload
npm run build    # static build into ./dist
npm run preview  # serve ./dist exactly as it will be deployed
```

Use `npm run dev` for writing: edits to Markdown, `src/data/cv.ts`, pages, and
CSS all hot-reload. Use `npm run build && npm run preview` to check what
actually ships — drafts excluded, sitemap generated, assets hashed.

`/sitemap-index.xml` 404s under `npm run dev` and only exists after a build.
That's expected: `@astrojs/sitemap` is a build-time integration.

### The dev server is a background daemon

As of Astro 7, `astro dev` detaches instead of holding the terminal, and Ctrl-C
does **not** stop it:

```bash
npx astro dev status   # is one running, and on what port
npx astro dev logs     # its output, including build errors
npx astro dev stop     # actually shut it down
```

If you see `Dev server failed to start within 30s`, that is the daemon's
readiness watchdog, not a broken site. Two known causes:

1. **stdout isn't a TTY** — piped shells, CI, some editor-integrated terminals.
   It starts fine from a normal interactive terminal.
2. **Another Astro process is already running.** Check with
   `npx astro dev status` and `ps aux | grep astro`, then `npx astro dev stop`
   or kill the stray process and retry.

`npm run preview` against a fresh build is unaffected by all of this and is the
reliable fallback.

## Adding a blog post

Create a Markdown file in `src/content/blog/`. The filename becomes the URL
slug — `src/content/blog/some-idea.md` is served at `/blog/some-idea/`.

```markdown
---
title: 'A title in quotes'
description: 'One sentence. Used in the listing, the RSS feed, and OpenGraph tags.'
date: 2026-08-24
tags: ['optional', 'list']
draft: false
---

Body text in Markdown.
```

Frontmatter is validated by a zod schema in [`src/content.config.ts`](src/content.config.ts).
`title`, `description`, and `date` are required; `tags` is optional; `draft`
defaults to `false`. A typo in a field name fails the build with a readable
error rather than silently producing a broken page.

**Drafts.** `draft: true` posts are visible in `npm run dev` (with a "Draft"
badge) and excluded from `npm run build` — so they stay out of the live site,
the blog index, the sitemap, and the RSS feed. The filtering happens in one
place, [`src/lib/posts.ts`](src/lib/posts.ts), which every page and the feed
read from.

`src/content/blog/draft-example.md` exists to demonstrate this. Delete it once
you've seen it work.

## Updating the CV

Two things to update, independently:

1. **The web version** — edit [`src/data/cv.ts`](src/data/cv.ts). It is a
   single typed object with `education`, `experience`, `publications`, and
   `skills` arrays. `src/pages/cv.astro` maps over them, so you add an entry by
   adding an object to an array and never touch markup. TypeScript will flag a
   missing required field.
2. **The PDF** — replace `public/cv.pdf`. Anything in `public/` is copied to
   the site root verbatim, so it stays at `/cv.pdf`. The file currently there is
   a generated placeholder.

## Editing the other pages

| Page | Where |
| --- | --- |
| Home bio | `src/pages/index.astro` |
| Projects | the `projects` array at the top of `src/pages/projects.astro` |
| Now | `src/pages/now.astro` (bump `lastUpdated` when you revise it) |
| Site title, description, nav | `src/consts.ts` |
| Colours, type scale, spacing | the custom properties at the top of `src/styles/global.css` |

## What the build produces

`npm run build` writes `./dist`, which contains:

- a directory-per-route HTML build (`/blog/some-idea/index.html`)
- `rss.xml` — the feed, from `src/pages/rss.xml.ts`
- `sitemap-index.xml` and `sitemap-0.xml` — from `@astrojs/sitemap`, with `/404/`
  filtered out
- `CNAME`, `cv.pdf`, `favicon.svg` — copied from `public/`

## One-time setup you still need to do by hand

None of this lives in the repo — it's account and DNS configuration.

**GitHub**

1. Create the repository as `tayebzaidi/tayebzaidi.github.io` and push `main`.
2. **Settings → Pages → Build and deployment → Source: GitHub Actions.** This is
   the step people miss. If Source is left on "Deploy from a branch", the
   workflow runs green and nothing is published.
3. Push once and check the run in the Actions tab. The first deploy also creates
   the `github-pages` environment.
4. **Settings → Pages → Custom domain: `tayebzaidi.com`.** GitHub reads
   `public/CNAME` from the build, but setting it in the UI is what triggers
   certificate issuance. Tick **Enforce HTTPS** once the certificate is issued
   (can take a few minutes to an hour).

**Cloudflare DNS — tayebzaidi.com**

Point the apex at GitHub Pages. Set these records **DNS-only (grey cloud)**, not
proxied — proxying breaks GitHub's certificate issuance:

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `tayebzaidi.github.io` |

(Verify those IPs against GitHub's current
[Pages IP list](https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
before relying on them.)

Once DNS resolves, set SSL/TLS mode to **Full (strict)** if you later enable
proxying.

**Cloudflare — tayebzaidi.org → tayebzaidi.com**

On the `.org` zone, add a proxied (orange cloud) `A` record for `@` pointing at
`192.0.2.1` — a dummy address, since a redirect rule needs a record to attach
to — then create a **Redirect Rule**: match hostname `tayebzaidi.org` (and
`www.tayebzaidi.org`), redirect to
`https://tayebzaidi.com${http.request.uri.path}` with status **301**, preserving
the query string.

## Upgrading, later

`npm outdated` and Astro's [upgrade guides](https://docs.astro.build/en/upgrade-astro/)
cover it. The pieces most likely to move under you are the content collections
API (`src/content.config.ts`, `src/lib/posts.ts`) and the pinned action versions
in `.github/workflows/deploy.yml`. Everything else here is HTML and CSS.
