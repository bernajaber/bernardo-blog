# Changelog

## v0.1.0 — 2026-02-26

### Added
- Home page with Latest featured post, Topics tag list, and Writing chronological archive
- Article pages with title, formatted date, reading time estimate, and Markdown rendering
- Dynamic Topics filter pages (`/topics/[tag]`)
- About page with bio and social links (configured via `src/config.ts`)
- Dark/light mode with Flexoki palette, localStorage persistence, no-flash on load, and keyboard shortcut D
- RSS 2.0 feed at `/feed.xml`
- Mobile-responsive layout (375px, 768px, 1440px)
- 404 page
- 33 automated acceptance tests (`node tests/blog.test.js`)

### Fixed
- Added `:focus-visible` keyboard focus indicators (accessibility)
- PostList link structure improved for screen reader compatibility
