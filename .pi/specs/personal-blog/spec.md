# Spec: Personal Blog — Product Philosophies

## Description
A minimalist personal blog for writing and publishing short essays about product philosophy. The blog is text-first, distraction-free, and has a warm, ink-on-paper aesthetic inspired by stephango.com. Readers can browse by topic or scroll a chronological archive. Dark and light modes adapt to reading preference.

## Design Reference

### stephango.com — Key Findings

**Layout & Navigation**
- Minimal top nav: site name/logo on the left, only 2–3 links on the right (About, Now)
- No sidebar, no widgets — full-width single column for all content
- Home page has three distinct sections stacked vertically: Latest, Topics, Writing

**Home Page Structure**
- "Latest" section: featured most recent post with title, date, read time, and a teaser sentence
- "Topics" section: flat comma-separated tag list (not a cloud, not pills — just inline commas)
- "Writing" section: full reverse-chronological list formatted as `YYYY · MM  Title`

**Article Page Structure**
- Clean heading, date + reading time estimate below title
- Short essays (typically < 500 words), no clutter
- Horizontal rule dividers between sections
- Footer at article bottom for navigation back

**Typography & Color (Flexoki)**
- Warm monochromatic base: near-black (`#100F0F`) on warm paper (`#FFFCF0`) in light mode; inverted in dark
- Accent for links: cyan (`#3AA99F` dark / `#24837B` light)
- Body text: serif or legible sans, single font family
- Large generous line height for reading comfort

**Dark/Light Mode**
- Toggle accessible via a button in the top nav
- Respects `prefers-color-scheme` on first load, then remembers user preference

**What does NOT apply from stephango.com**
- "Now" page (out of scope for now)
- Recipes section
- Social media table in About

---

## Acceptance Scenarios

- [ ] Visitor lands on the home page and sees the most recently published post featured at the top
- [ ] Visitor sees a flat comma-separated list of all topics/tags on the home page
- [ ] Visitor sees the full list of posts in reverse-chronological order, formatted as `YYYY · MM  Title`
- [ ] Visitor clicks a topic tag and sees only the posts with that tag
- [ ] Visitor reads an article and sees the title, publication date, and estimated reading time
- [ ] Visitor reads an article with well-formatted headings, paragraphs, blockquotes, and inline code
- [ ] Visitor visits the About page and reads a personal bio
- [ ] Visitor can toggle between dark and light mode via a button in the navigation
- [ ] On first visit the site respects the operating system dark/light preference
- [ ] After toggling, the color mode preference is remembered on subsequent visits (localStorage)
- [ ] Visitor can subscribe via RSS (a feed.xml is available)
- [ ] Site is fully usable and readable on mobile (375px) without horizontal scrolling
- [ ] Empty state: if no posts exist, home page shows a clear "No posts yet" message
- [ ] All internal links resolve correctly; no broken links

---

## Assumed Decisions

- **Framework — Astro**: Static site generator. No database, no server. Pages are built from Markdown files. Consequence: operator writes posts as `.md` files, runs `npm run build` to publish. Alternative was 11ty (less modern DX) or Next.js (overkill for a static blog).
- **Styling — Pure CSS + CSS custom properties**: Flexoki palette implemented as CSS variables. No Tailwind, no CSS-in-JS. Consequence: simple, readable styles; operator can easily tweak colors by editing one CSS file.
- **Dark mode — CSS + localStorage**: Mode toggle stored in localStorage and applied via a `data-theme` attribute on `<html>`. No flash on reload. Consequence: preference persists across visits.
- **Content format — Markdown with frontmatter**: Each post is a `.md` file with `title`, `date`, `tags`, and optional `description` fields. Consequence: simple to write, easy to migrate elsewhere.
- **Deployment — not in scope**: This spec covers the site code only. Deployment to Vercel/Netlify is the operator's choice.
- **Comments — excluded**: No comment system. Consequence: simpler, faster, no third-party scripts.
- **Search — excluded**: No search functionality. Consequence: readers browse by topic or scroll the archive.
- **Author identity fields**: Site name, bio, and social links will be configured in a single `src/config.ts` file. Consequence: easy to update without touching layouts.

---

## Constraints

- No CMS, no database, no authentication
- No comments, no search, no analytics
- No "Now" page, no external embeds
- Posts are authored as local Markdown files only

---

## Dependencies

None. This is a greenfield project.

---

## Review Depth

**simple** — Static site with Markdown content, no backend, no user accounts, no payments. Local storage is used only for theme preference (non-sensitive).
