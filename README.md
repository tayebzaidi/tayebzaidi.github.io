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

## Hosting and DNS

None of this lives in the repo. It's account and DNS configuration, recorded
here so it can be checked or rebuilt. Both domains are registered at Namecheap.

| Domain | Registrar | DNS | Purpose |
| --- | --- | --- | --- |
| `tayebzaidi.com` | Namecheap | Namecheap BasicDNS | The site, served by GitHub Pages |
| `tayebzaidi.org` | Namecheap | Cloudflare (free plan) | 301 redirect to `tayebzaidi.com` |

### GitHub

- **Repo Settings → Pages → Source: GitHub Actions.** It must not be "Deploy
  from a branch": that runs GitHub's own Jekyll build on every push alongside
  the Astro workflow, and the Jekyll build fails. Don't "fix" that with a
  `.nojekyll` file, which would publish the raw repo instead.
- **Repo Settings → Pages → Custom domain: `tayebzaidi.com`**, with
  **Enforce HTTPS** on. GitHub issues and renews the Let's Encrypt certificate
  (covering `tayebzaidi.com` and `www`) automatically. `public/CNAME` holds the
  same domain.
- **Account Settings → Pages → Verified domains: `tayebzaidi.com`.** This stops
  anyone else's GitHub Pages site from claiming the domain. It depends on the
  `_github-pages-challenge-tayebzaidi` TXT record below; keep that record.

### tayebzaidi.com: Namecheap Advanced DNS

| Type | Host | Value | Purpose |
| --- | --- | --- | --- |
| A | `@` | `185.199.108.153` | GitHub Pages |
| A | `@` | `185.199.109.153` | GitHub Pages |
| A | `@` | `185.199.110.153` | GitHub Pages |
| A | `@` | `185.199.111.153` | GitHub Pages |
| CNAME | `www` | `tayebzaidi.github.io.` | GitHub Pages (`www` redirects to the bare domain) |
| TXT | `_github-pages-challenge-tayebzaidi` | *(value from GitHub)* | Domain verification |
| MX | `@` | `eforward1`–`eforward5.registrar-servers.com` | Namecheap email forwarding |
| TXT | `@` | `v=spf1 include:spf.efwd.registrar-servers.com ~all` | Namecheap email forwarding |

- The bare domain needs A records because DNS doesn't allow a CNAME there. The
  four IPs are GitHub's shared Pages servers; check them against
  [GitHub's docs](https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
  if anything breaks. A single Namecheap `ALIAS @ → tayebzaidi.github.io`
  record would also work, instead of the four A records (not as well as them).
- In Namecheap's Host field, enter only the part before `.tayebzaidi.com`.
  Namecheap appends the domain itself.
- The MX and SPF records are for email forwarding (**Manage → Redirect
  Email**). They don't affect the website; leave them in place.
- DNSSEC is off.

### tayebzaidi.org: Cloudflare

Namecheap's own URL redirect can't serve HTTPS (`https://tayebzaidi.org` timed
out) and drops the path, so the `.org` uses Cloudflare instead. At Namecheap,
**tayebzaidi.org → Nameservers** is set to **Custom DNS** with Cloudflare's
`aitana.ns.cloudflare.com` and `ethan.ns.cloudflare.com`.

**DNS → Records**

| Type | Name | Value | Proxy |
| --- | --- | --- | --- |
| A | `tayebzaidi.org` | `162.255.119.23` | Proxied (orange cloud) |
| A | `www` | `162.255.119.23` | Proxied (orange cloud) |

The address doesn't matter (it's Namecheap's old forwarder, imported during
setup). The redirect rule answers every request at Cloudflare, so the origin is
never contacted. What matters is **Proxied**: a grey-cloud record bypasses the
rule. There are no email records; the `.org` has no mail.

**Rules → Redirect Rules**

- **When:** custom filter expression
  `(http.host eq "tayebzaidi.org") or (http.host eq "www.tayebzaidi.org")`.
  The field must be **Hostname**, not **URI Full**, which never matches a bare
  hostname.
- **Then:** Dynamic, `concat("https://tayebzaidi.com", http.request.uri.path)`,
  **301**, **Preserve query string** on.

Result: `http(s)://(www.)tayebzaidi.org/<path>?<query>` →
`https://tayebzaidi.com/<path>?<query>`. Cloudflare issues the `.org`
certificate itself.

### Checking it

```bash
dig +short tayebzaidi.com                   # the four 185.199.x.153 addresses
dig +short www.tayebzaidi.com               # tayebzaidi.github.io + those addresses
dig +short NS tayebzaidi.org                # aitana/ethan.ns.cloudflare.com
curl -sI http://tayebzaidi.com/ | grep -iE '^(HTTP|location)'       # 301 → https://tayebzaidi.com/
curl -sI https://tayebzaidi.org/cv/ | grep -iE '^(HTTP|location)'   # 301 → https://tayebzaidi.com/cv/
```

## Upgrading, later

`npm outdated` and Astro's [upgrade guides](https://docs.astro.build/en/upgrade-astro/)
cover it. The pieces most likely to move under you are the content collections
API (`src/content.config.ts`, `src/lib/posts.ts`) and the pinned action versions
in `.github/workflows/deploy.yml`. Everything else here is HTML and CSS.
