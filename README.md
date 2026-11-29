# Jaye Tan — Portfolio

Personal portfolio for Jaye Tan, a senior software engineer with 12+ years of experience across
WordPress/PHP platforms, full-stack web, and agentic AI. Built with Astro and deployed to GitHub
Pages at [jayetan.github.io](https://jayetan.github.io/).

- Static site: no backend or database. Leadfeeder visitor tracking is the only third-party
  runtime request.
- Two themes (system preference by default, persisted manual toggle) with no flash on load.
- Case studies as Markdown content, project archive as Zod-validated JSON.
- Small client-side enhancements only (theme toggle, mobile nav, portfolio terminal, work
  load-more); all content is readable without JavaScript.
- Generated `llms.txt`, Markdown case-study twins, sitemap, and JSON-LD for crawlers and agents.

## Requirements

Node.js 22.12 or newer.

## Commands

| Command           | Action                                      |
| ----------------- | ------------------------------------------- |
| `npm install`     | Install dependencies                        |
| `npm run dev`     | Start the dev server at `localhost:4321`    |
| `npm run build`   | Build the static site to `dist/`            |
| `npm run preview` | Preview the built site locally              |

## Where to edit content

| What                                   | Where                                      |
| -------------------------------------- | ------------------------------------------ |
| Name, email, socials, metadata, resume | `src/data/site.ts`                         |
| Home-page copy, experience, about photo| `src/pages/index.astro`                    |
| Selected client sites                  | `src/data/sites.ts`                        |
| Skills and tags                        | `src/data/skills.ts`                       |
| Case studies                           | `src/content/work/*.md`                    |
| Project archive                        | `src/data/projects.json`                   |
| Project screenshots                    | `public/projects/`                         |
| Resume PDF                             | `public/jaye_tan_resume.pdf`               |
| Profile photo                          | `public/profile.png`                       |
| Logo, favicon, social image            | `public/logo*.svg`, `favicon.png`, `og-image.png` |
| Site URL and deployment                | `astro.config.mjs`                         |

### Keeping assets current

1. **Resume** — `public/jaye_tan_resume.pdf`; the path is `links.resume` in `src/data/site.ts`.
2. **Photo** — `public/profile.png`, with its `alt` text in the About section of
   `src/pages/index.astro`.
3. **Case-study images** — `src/content/work/agentic-hr-chatbot.md` still uses placeholder alt
   text (`coverAlt`) and an "illustrative example" caption. Update those when the final cover is
   set. The `placeholder-*.svg` files under `public/projects/` are unused and can be deleted.
4. **Selected sites** — confirm the labels, descriptions, and permission to showcase each site in
   `src/data/sites.ts`.
5. **Experience** — the timeline array at the top of `src/pages/index.astro`.
6. **Project archive** — entries in `src/data/projects.json` and their images in
   `public/projects/`.
7. **Site URL** — `astro.config.mjs` is set to `https://jayetan.github.io` with no `base`, so the
   site is served from the domain root (see [Deploying](#deploying-to-github-pages)).

## Editing content

### Case studies

Each case study is one Markdown file in `src/content/work/`, with frontmatter:

```yaml
---
title: 'Project title'
summary: 'One-sentence card summary.' # 200 chars max
description: 'Meta description for search results and social sharing.' # 200 chars max
order: 1 # order of featured cards on the home page
status: 'Internal tool' # shown as a label on the page
tags: ['LangChain', 'LangGraph'] # 2–5
cover: '/projects/cover.webp' # optional hero image
coverAlt: 'What the cover image shows' # required with cover
coverCaption: 'Optional caption under the cover.' # optional, requires cover
gallery: # optional, up to 8
  - src: '/projects/shot-1.webp'
    alt: 'What the screenshot shows'
    caption: 'Optional caption.' # optional
---
```

The page URL comes from the file name: `agentic-hr-chatbot.md` → `/work/agentic-hr-chatbot/`.
Headings inside the body are free-form; most case studies follow a common arc: Overview, The
problem or challenge, What I built or Implementation, Tech stack, Outcome, What I learned.

Images can live anywhere under `public/`. The `cover` renders full width under the page title.
When a case study has a `gallery`, the images stack in a column to the right of the copy and move
below it on narrow screens. When there is no gallery, the copy takes the full layout width.

To feature an archive entry as a full case-study card, set `caseStudy` in `projects.json` to that
file name (without `.md`). Case-study cards appear first on the home page; archive entries that
already have a case study are not repeated in the project grid.

### Project archive (`src/data/projects.json`)

An array of objects. The build **fails** if the data is invalid, so mistakes cannot ship.

| Field        | Required | Notes                                                                 |
| ------------ | -------- | --------------------------------------------------------------------- |
| `id`         | yes      | kebab-case, unique                                                    |
| `name`       | yes      | Project name, or a generic label for confidential work                |
| `year`       | yes      | e.g. `2019` or `2018-2020`                                            |
| `status`     | yes      | `active`, `ongoing`, `superseded`, or `decommissioned`                |
| `size`       | yes      | `large` (2×2), `medium` (2×1), or `small` (1×1)                       |
| `summary`    | yes      | One line, 140 characters max                                          |
| `role`       | no       | e.g. `Sole developer`                                                 |
| `tags`       | yes      | 2–5 tags                                                              |
| `image`      | no       | Path under `public/projects/`, e.g. `/projects/site.webp`. On `small` tiles it renders as a compact mark, so a logo works there |
| `imageAlt`   | required with `image` | Meaningful description of the screenshot                 |
| `url`        | no       | Live URL for `active` projects, or a `web.archive.org` snapshot       |
| `caseStudy`  | no       | Case study file name in `src/content/work/`, without `.md`            |
| `note`       | no       | Short context; required in practice for `superseded` projects         |

Add one object to the array, for example:

```json
{
  "id": "client-booking-site",
  "name": "WooCommerce booking site for a small business",
  "year": "2021",
  "status": "superseded",
  "size": "medium",
  "summary": "Booking-focused WooCommerce build with a custom theme and checkout flow.",
  "role": "Lead developer",
  "tags": ["WordPress", "WooCommerce", "PHP"],
  "note": "Site is live but was redesigned by another team; this is my original build."
}
```

Rules enforced or expected:

- A `url` is allowed for `active` projects, or as a `web.archive.org` snapshot for other
  statuses. Other cards render without an external link.
- A card links out only when it has a `caseStudy` or `url`; otherwise it is a plain article.
- Never link to a dead URL. Use `status` and `note` to be honest about what changed.
- Cards with no image use the text-only layout — do not add placeholder images.
- Ordering is automatic: grouped by size (`large`, then `medium`, then `small`), newest year first
  within each group. `large` is for the best 2–3 projects.

Images should be modern formats (WebP/AVIF) placed in `public/projects/`.

### Skills, site metadata, links

- `src/data/skills.ts` — skill groups and tags.
- `src/data/site.ts` — name, email, social handles, location, page title/description, resume path.

## AI and crawler discoverability

- `llms.txt` is generated at build time from the site data, case studies, project archive, and
  skills (`src/pages/llms.txt.ts`). It is served at `/llms.txt` under the configured `base` and
  linked from every page via `<link rel="alternate" type="text/plain">`.
- Every case study has a Markdown twin at `/work/<slug>.md`, generated from the same source file
  (`src/pages/work/[slug].md.ts`) and advertised with a `text/markdown` alternate link.
- `robots.txt` allows all crawlers and points to the sitemap and `llms.txt`.
- JSON-LD is emitted on the home page (`WebSite`, `ProfilePage`, `Person` with `sameAs` and
  `knowsAbout`) and on case studies (`TechArticle`, `BreadcrumbList`).
- All URLs are derived from `site`/`base` in `astro.config.mjs`, so these files follow deployment
  changes automatically.
- Because the site is a `<username>.github.io` user site, `robots.txt`, `llms.txt`, and the
  sitemap are all served from the domain root where crawlers expect them.

## Deploying to GitHub Pages

1. Name the GitHub repository `jayetan.github.io` so Pages serves it from the domain root, not a
   `/<repo>/` subpath.
2. Push the repository to GitHub with `master` as the default branch.
3. In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Push to `master`. The workflow in `.github/workflows/deploy.yml` builds and deploys the site
   to `https://jayetan.github.io/`.

Optional custom domain: add `public/CNAME` containing the domain, configure DNS, and enable
HTTPS in the Pages settings.

## Project structure

```
.github/workflows/deploy.yml   GitHub Pages build + deploy
public/                        favicon, og-image, logos, robots.txt, resume, photo, projects/
src/components/                Header, Hero, AgentTerminal, WorkFeed, WorkCard, ProjectTile,
                               StatusBadge, SkillGroup, ThemeToggle, Footer
src/content/work/              one Markdown file per case study
src/content.config.ts          case-study frontmatter schema
src/data/projects.json         project archive data (Zod-validated at build time)
src/data/site.ts               personal data, links, metadata
src/data/sites.ts              selected client sites shown in the work section
src/data/skills.ts             skill groups
src/layouts/Base.astro         head/meta/OG/JSON-LD, skip link, header, footer
src/lib/projects.ts            archive schema + ordering (fails the build on bad data)
src/lib/url.ts                 base-path helper for GitHub Pages
src/pages/index.astro          home page
src/pages/work/[slug].astro    case study pages
src/pages/work/[slug].md.ts    Markdown versions of case studies for agents
src/pages/llms.txt.ts          generated llms.txt site overview
src/pages/404.astro            not-found page
src/styles/global.css          tokens, reset, typography, components
astro.config.mjs               site/base, sitemap
```

## Notes

- Accessibility: semantic landmarks, one `h1` per page, skip link, visible focus styles, keyboard
  navigation, text status badges (never color alone), and `prefers-reduced-motion` support.
- Fonts are self-hosted from `@fontsource-variable` packages; there are no Google Fonts requests.
- Leadfeeder visitor tracking is loaded from the inline script in `src/layouts/Base.astro`.
  Remove that script if tracking is not wanted.
