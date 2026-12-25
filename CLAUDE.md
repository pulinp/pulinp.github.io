# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Pulin Prabhu's personal portfolio site, served at `pulinpprabhu.com`. Pure static HTML/CSS/JS — no build step, no bundler, no package manager, no test suite.

The site is `index.html` plus `work/`, `speaking/`, `judging/`, `leadership/`, `writing/`, `art/`, `about/` and `contact/` (each an `index.html`), and `work/post.html` for articles. The older single-page site is in git history before December 2026.

**Hosting:** Cloudflare Workers static assets, configured in `wrangler.jsonc`. `.assetsignore` lists repository files that are not published. Pushing to `main` deploys automatically (Cloudflare Workers Builds, deploy command `npx wrangler deploy`). To deploy by hand, run the same command. GitHub Pages no longer serves the site; `pulinp.github.io` only redirects to the domain, which is why `CNAME` stays. The domain reaches the Worker through a route (`pulinpprabhu.com/*`); `hosting/www/` is a separate small Worker that redirects `www`. DNS for the domain is also on Cloudflare; `calendar.pulinpprabhu.com` (Vercel) and the mail records are separate and must not be touched.

## Local development

There is no dev server script or build command. To preview changes:

```bash
python3 -m http.server 8000
# then open http://localhost:8000/index.html
```

Serving over HTTP is **required**, not optional: `work/post.html` and the Machine-mode renderer use `fetch()` to load markdown files, which fails silently under `file://`.

## Verification (no test suite exists)

There's no linter or test runner configured. The verification pattern used throughout this repo's history:
- **JS syntax**: `node --check path/to/file.js` (or extract inline `<script>` blocks with a quick Python regex and check those).
- **HTML tag balance**: Python's `html.parser.HTMLParser`, walking start/end tags and asserting the stack empties cleanly.
- **Resource/route smoke test**: run the local server above and `curl -s -o /dev/null -w "%{http_code}"` each changed path.
- **Content correctness** (for `work/posts/*.md`): run the front-matter parser and `marked.parse()` logic against real files in Node to confirm they render without silently swallowing content.

## Architecture: the redesign

Multi-page static site. The header and footer markup is **repeated in every page** (no build step), so a menu or footer change must be made in all eleven page files and `404.html`. Each page sets `window.SITE_BASE` (`''` on the homepage, `'../'` elsewhere) in its `<head>`.

Every local script and stylesheet link carries `?v=...`. After changing any file in `assets/js/` or `assets/css/`, change that value in all eleven pages, or returning visitors keep the old copy (a stale `covers.js` shows as blank drawings).

**Styles** (`assets/css/`)
- `site.css` — design tokens on `:root` (light, system dark, and `data-theme="dark"`; keep the two dark blocks in sync) and all page styles. Fonts: Archivo at 125% width (headings; `expanded` in the `font` shorthand), Funnel Sans (body). Main breakpoints: 1020px (menu collapses) and 760px (single column).
- `footer.css` — the footer, deliberately kept in its own older look (Fraunces, Archivo, IBM Plex Mono, Unbounded, orange ASCII hands). The owner wants that look kept. Four layers on the page's 1200px column: headline and links, hands, wordmark, status line.
- `modes.css` — Machine and Chat views and the floating Human/Machine/Chat island, also kept in their original look with their own tokens (last block of the file). The owner asked for the original here too.

**Scripts** (`assets/js/`, plain globals, not modules)
- `site.js` — menu, theme, pause motion (`html[data-still]`), Home figure, Writing filters, and rendering of `events.js`.
- `events.js` — webinar, talks, headshots, judging panels and photos. Anything still holding a `[PLACEHOLDER]` renders only on localhost (marked in orange) and is hidden on the public site; `site.js` does this. Judging joins the public menu once one judging entry is complete. It also holds everything on `leadership/` (roles, events grouped by `kind`), which joins the public menu once three entries are complete. Never add events that did not happen.
- `covers.js` — animated canvas drawings, `<canvas data-cover="<slug>">`, matched to posts by slug. A new post needs a drawing here.
- `covers-more.js` — a second drawing per on-site article (`<slug>-2`), loaded only on the Art page. Same helpers, through `Covers.extend()`.
- `footer.js` — the ASCII hands and the fitted PULIN wordmark.
- `kb.js` — the `KB` array, single source of truth for Machine and Chat; also `sectionForEntry(e)` (entry to root-relative page path), `goTo(path)` and `renderRawMarkdownToHTML()`. After editing, run `node mcp/export-kb.js`.
- `mode-switch.js`, `mode-transition.js`, `chat-widget.js` — Human/Machine/Chat, on every page. Load after `kb.js`, in that order. Machine mode shows literal, unstyled markdown on purpose. Chat uses `window.claude.use('sample')` and is grounded only in the KB.
- `home.js` — homepage only: whole-site Machine text.
- `forms.js` — the eight contact forms, all on `contact/form.html?for=<key>` (one template, like `work/post.html`). Load before `site.js`. Not hooked up yet: while `ENDPOINT` is empty the button opens the visitor's email app; set it to a form-data POST URL to send directly. A new form needs an entry here and a tile in `contact/index.html`.
- `palette.js` — the command palette (⌘K, Ctrl+K, `/`), on every page.
- `page-machine.js` — Machine text for the eight section pages and the contact forms, built from each page's own content. Load after `site.js`.
- `post.js` — `work/post.html` only: front matter, markdown, read time, next post.

## Architecture: `work/` (the archive/case-study blog)

`work/post.html` is one reusable template, not 40 separate files. It reads `?p=<slug>` from the URL, `fetch()`es `work/posts/<slug>.md`, and renders it. It has the same Human/Machine/Chat modes as the homepage (Machine mode here shows a per-post markdown dump — front matter folded into a short header, then the raw body, then the original-work link — built by `buildPostMachineMarkdown()`).

Each `work/posts/*.md` file is hand-authored front matter + a markdown body:

```
---
title: ...
dek: ...
category: ...
date: ...
hero: ../assets/images/whatever.png   (not shown in the redesign; posts open with their drawing)
back: ../index.html#work          (not used in the redesign)
original_href: <the real external artifact — PDF, Slides, Figma, Drive>
original_label: ...
---
(markdown body)
```

The front-matter parser (in `assets/js/post.js`) is hand-rolled, not a real YAML parser: it splits on the first `\n---` after the opening `---` and reads simple `key: value` lines. Markdown body rendering uses `marked.js` (loaded from a pinned CDN version) for Human mode.

**Content conventions**, if adding or editing a post:
- Voice is first-person as Pulin, grounded only in the real source material (the linked PDFs in `assets/documents/`, or content fetched from the original Drive/Slides/Figma link) — never invented metrics or claims.
- Every post ends by linking to the **actual original artifact**, once, via `original_href`/`original_label` — don't also re-link the same URL elsewhere in the body (this was a real bug fixed once already: don't reintroduce duplicate links to the same URL on one page).
- If a project has multiple original artifacts (e.g. a written report + a Figma prototype), the primary `original_href` should be the fuller/canonical one (the report, the design file), with the secondary artifact linked once inline in the body — not the other way around.
- New/renamed posts must be kept in sync in four places: the `work/posts/<slug>.md` file itself, the cards in `writing/index.html` and `art/index.html` (no totals are typed by hand; the chapter goes in `data-cat`), the drawing in `assets/js/covers.js`, and the corresponding `arc-*`/`case-*` entry in the `KB` array in `assets/js/kb.js` (which also drives the Machine-mode whole-site index, the chat's grounding text and the "Next" link: entries are in reading order, chapter by chapter).
- `assets/documents/` holds the local PDFs referenced as original sources for some posts (Design Diary entries, a couple of case studies); `assets/images/logos/companies.svg` holds the one-color company logos in the homepage row (one `<symbol>` each, colored by the text color); `assets/images/` holds hero images, largely reused from the old `index.html`'s project gallery.

## Facts to keep consistent

Name in print: Pulin P Prabhu, referred to by name and without a pronoun. Titles: Technical Program Manager III at HireEZ; Founding Product and Program Manager at VYBD.AI; Product Management Intern at Carrier. ICICI Lombard: IL TakeCare has 2M+ users and iPartner Pro 200K. Six merged articles stay as short pointers so old links work; they have no card.

## Other files

- `animated-avatar.html` — a standalone, unrelated experiment; not linked from the main site.
- `404.html` — the not-found page (`not_found_handling` in `wrangler.jsonc`). Its links start with `/`, because it can be served from any address. It repeats the header and footer too.
