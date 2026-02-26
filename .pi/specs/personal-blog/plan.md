# Plan: Personal Blog — Product Philosophies

## What will be built
A minimalist personal blog where the owner writes Markdown posts about product philosophy. Visitors browse a chronological archive, filter by topic, and read clean articles. Dark and light modes are supported with preference saved between visits. An RSS feed is available for subscribers.

## Stack
- **Runtime**: Browser (static site — no server needed)
- **Language**: TypeScript
- **Framework**: Astro v4 (static site generator)
- **Styling**: Pure CSS with custom properties (Flexoki palette)
- **Content**: Astro Content Collections (Markdown files with frontmatter)
- **Justification**: Astro compiles Markdown into zero-JS static HTML, perfect for a text-first blog. Content Collections give type-safe frontmatter parsing with no config overhead. No database needed.

## File Structure

```
bernardo-blog/
├── src/
│   ├── config.ts                  — site name, bio, author info, social links
│   ├── styles/
│   │   └── global.css             — Flexoki palette CSS vars, base styles, dark/light themes
│   ├── layouts/
│   │   └── BaseLayout.astro       — HTML shell: <head>, nav, footer, theme script
│   ├── components/
│   │   ├── Nav.astro              — top navigation with site name + links + theme toggle
│   │   ├── ThemeToggle.astro      — dark/light button with accessible label
│   │   └── PostList.astro         — reusable "YYYY · MM  Title" post list item
│   ├── pages/
│   │   ├── index.astro            — home: Latest, Topics, Writing sections
│   │   ├── about.astro            — about page with bio
│   │   ├── blog/
│   │   │   └── [...slug].astro    — dynamic article page route
│   │   ├── topics/
│   │   │   └── [tag].astro        — dynamic topic filter page
│   │   └── feed.xml.ts            — RSS feed endpoint
│   └── content/
│       ├── config.ts              — Zod schema for blog collection
│       └── blog/
│           ├── file-over-app.md   — sample post 1
│           └── less-is-more.md    — sample post 2
├── public/
│   └── favicon.svg                — simple SVG favicon
├── tests/
│   └── blog.test.js               — Node.js assert tests for all scenarios
├── astro.config.mjs               — Astro configuration
├── package.json
└── tsconfig.json
```

## Build Tasks (atomic, ordered)

### Task 1: Project scaffold and Flexoki design system
- **What**: Initialize the Astro project, install dependencies, create global CSS with the full Flexoki palette as CSS custom properties (`--bg`, `--tx`, `--tx-2`, `--ui`, `--cy` for links, etc.), and create `BaseLayout.astro` with the HTML shell (head with meta/fonts, nav, footer, and the no-flash theme script injected via `<script is:inline>`).
- **Files**: `package.json`, `astro.config.mjs`, `tsconfig.json`, `src/styles/global.css`, `src/layouts/BaseLayout.astro`, `src/config.ts`, `public/favicon.svg`
- **Done when**: `npm run dev` starts without errors and the browser shows a blank page with Flexoki background color applied (warm cream in light mode)
- **Scenarios covered**: Dark/light mode respects OS preference on first visit

### Task 2: Navigation and dark/light mode toggle
- **What**: Build `Nav.astro` with the site name linking to home, right-side links (About), and a theme toggle button. Build `ThemeToggle.astro` with client-side JS that reads/writes `localStorage` and flips `data-theme` on `<html>`. CSS transitions for smooth color change.
- **Files**: `src/components/Nav.astro`, `src/components/ThemeToggle.astro`, `src/styles/global.css` (updated)
- **Done when**: Clicking the toggle button switches between dark and light modes. Reloading the page keeps the chosen mode. No color flash on load.
- **Scenarios covered**: Toggle between dark and light mode; preference remembered after reload; OS preference on first visit

### Task 3: Content collection and sample posts
- **What**: Define the Astro Content Collection schema (`title`, `date`, `tags`, optional `description`). Create 2 sample posts as `.md` files with realistic product philosophy content. Add a `readingTime` utility that counts words and returns a minutes estimate.
- **Files**: `src/content/config.ts`, `src/content/blog/file-over-app.md`, `src/content/blog/less-is-more.md`, `src/utils/readingTime.ts`
- **Done when**: `npm run build` compiles without errors; both posts are accessible at `/blog/file-over-app` and `/blog/less-is-more`
- **Scenarios covered**: (Foundation for all article scenarios)

### Task 4: Home page (Latest + Topics + Writing)
- **What**: Build `index.astro` with three stacked sections: (1) "Latest" — featured most-recent post card with title, date, reading time, and one-line teaser; (2) "Topics" — flat comma-separated tag list where each tag links to `/topics/[tag]`; (3) "Writing" — full reverse-chronological list in `YYYY · MM  Title` format. Include empty state: if no posts, show "No posts yet."
- **Files**: `src/pages/index.astro`, `src/components/PostList.astro`
- **Done when**: Home page shows both sample posts correctly in all three sections; tags link correctly; empty state text appears when posts array is empty (testable by temporarily removing posts)
- **Scenarios covered**: Visitor sees latest post; sees topics list; sees chronological archive; empty state

### Task 5: Article page
- **What**: Build `src/pages/blog/[...slug].astro` to render individual posts. Display title, formatted date (`Month YYYY`), reading time estimate, and the Markdown body. Style headings, paragraphs, blockquotes, `<code>`, `<hr>`, and lists with readable typography. Add a back link to the home page.
- **Files**: `src/pages/blog/[...slug].astro`, `src/styles/global.css` (prose styles)
- **Done when**: Visiting `/blog/file-over-app` shows the full article with correct title, date, reading time, and formatted Markdown content
- **Scenarios covered**: Visitor reads article; sees title, date, reading time; reads formatted content (headings, blockquotes, code)

### Task 6: Topics filter page
- **What**: Build `src/pages/topics/[tag].astro` as a dynamic route that collects all unique tags from all posts and generates a static page per tag. Each page lists posts with that tag in reverse-chronological order.
- **Files**: `src/pages/topics/[tag].astro`
- **Done when**: Visiting `/topics/product` (or whatever tag is on a sample post) shows only posts with that tag
- **Scenarios covered**: Visitor clicks a topic and sees filtered posts

### Task 7: About page
- **What**: Build `src/pages/about.astro` that renders the author's bio from `src/config.ts`. Include name, a short description, and optional social links (RSS, GitHub, Twitter/other).
- **Files**: `src/pages/about.astro`
- **Done when**: Visiting `/about` shows the bio and links without errors
- **Scenarios covered**: Visitor reads About page

### Task 8: RSS feed
- **What**: Build `src/pages/feed.xml.ts` as an Astro API endpoint that generates a valid RSS 2.0 XML feed with all posts sorted by date (title, link, pubDate, description).
- **Files**: `src/pages/feed.xml.ts`
- **Done when**: `GET /feed.xml` returns valid XML with RSS 2.0 structure containing both sample posts
- **Scenarios covered**: Visitor subscribes via RSS

### Task 9: Mobile responsiveness and polish
- **What**: Audit and fix layout at 375px, 768px, 1440px. Ensure nav links don't overflow on mobile. Verify all internal links resolve. Check empty states. Fine-tune spacing, line height, and font sizes for maximum reading comfort. Ensure no console errors.
- **Files**: `src/styles/global.css` (responsive additions), `src/layouts/BaseLayout.astro`
- **Done when**: All pages render correctly at 375px (no horizontal scroll), 768px, and 1440px. No broken links. No console errors.
- **Scenarios covered**: Mobile usability; all links resolve correctly

### Task 10: Write automated tests
- **What**: Create a Node.js test file that validates all acceptance scenarios by: (1) checking that the expected output files exist after `npm run build`, (2) parsing the generated HTML to assert expected content is present (post titles, tags, nav links, RSS feed structure).
- **Files**: `tests/blog.test.js`
- **Done when**: `node tests/blog.test.js` exits with code 0
- **Scenarios covered**: All 14 acceptance scenarios from the spec

---

## Review Depth: simple
Static site, no backend, no user data beyond localStorage theme preference, no payments, no auth.

## Risks
- **Astro version compatibility**: Astro v4 Content Collections API is stable. If a breaking change is encountered, fall back to `import.meta.glob` for reading Markdown files.
- No other significant risks — scope is small and well-defined.
