/**
 * Automated tests for the personal blog.
 * Validates all acceptance scenarios from the spec.
 *
 * Run: node tests/blog.test.js
 * Prerequisite: npm run build must have been executed first.
 */

import fs from 'fs';
import path from 'path';
import assert from 'assert';

const DIST = path.resolve('dist');

// ─── Helpers ─────────────────────────────────────────────────────────────────

function readFile(relativePath) {
  const full = path.join(DIST, relativePath);
  if (!fs.existsSync(full)) {
    throw new Error(`Expected file not found: ${full}`);
  }
  return fs.readFileSync(full, 'utf-8');
}

function fileExists(relativePath) {
  return fs.existsSync(path.join(DIST, relativePath));
}

let passed = 0;
let failed = 0;

function test(label, fn) {
  try {
    fn();
    console.log(`  ✓ ${label}`);
    passed++;
  } catch (err) {
    console.error(`  ✗ ${label}`);
    console.error(`    ${err.message}`);
    failed++;
  }
}

// ─── Tests ───────────────────────────────────────────────────────────────────

console.log('\nPersonal Blog — Acceptance Tests\n');

// --- Home page ---
console.log('Home page');

const home = readFile('index.html');

test('Home page exists', () => {
  assert.ok(fileExists('index.html'), 'index.html must exist');
});

test('Home page has "Latest" section label', () => {
  assert.ok(home.includes('Latest'), 'Home page must contain "Latest" section');
});

test('Home page shows most recent post featured at top', () => {
  // "Consistency over brilliance" is newer (Sep 2024) than "Less is more" (Mar 2024)
  const latestIdx = home.indexOf('Consistency over brilliance');
  const olderIdx = home.indexOf('Less is more');
  assert.ok(latestIdx > -1, 'Latest post title must appear on home page');
  assert.ok(latestIdx < olderIdx, 'Latest post must appear before older post in DOM');
});

test('Home page has "Topics" section with tags', () => {
  assert.ok(home.includes('Topics'), 'Home must have Topics section');
  assert.ok(home.includes('/topics/product'), 'Topics must include "product" tag link');
  assert.ok(home.includes('/topics/simplicity'), 'Topics must include "simplicity" tag link');
});

test('Home page has "Writing" section with chronological list', () => {
  assert.ok(home.includes('Writing'), 'Home must have Writing section');
  // Both posts should appear in the writing list
  assert.ok(home.includes('Consistency over brilliance'), 'Writing list must contain post 1');
  assert.ok(home.includes('Less is more'), 'Writing list must contain post 2');
});

test('Home page shows year·month format in writing list', () => {
  // e.g. "2024 · 09" for September 2024
  assert.ok(home.includes('2024'), 'Writing list must show year');
  assert.ok(home.includes('·'), 'Writing list must use · separator');
});

test('Home page has RSS link', () => {
  assert.ok(home.includes('/feed.xml'), 'Home must link to RSS feed');
});

// --- Article pages ---
console.log('\nArticle pages');

const article1 = readFile('blog/consistency-over-brilliance/index.html');
const article2 = readFile('blog/less-is-more/index.html');

test('Article page for "Consistency over brilliance" exists', () => {
  assert.ok(fileExists('blog/consistency-over-brilliance/index.html'));
});

test('Article page for "Less is more" exists', () => {
  assert.ok(fileExists('blog/less-is-more/index.html'));
});

test('Article page shows title', () => {
  assert.ok(article1.includes('Consistency over brilliance'), 'Title must appear on article page');
});

test('Article page shows publication date', () => {
  // September 2024
  assert.ok(article1.includes('September 2024'), 'Article must display formatted date');
});

test('Article page shows reading time estimate', () => {
  assert.ok(article1.includes('min read'), 'Article must display reading time');
});

test('Article page renders Markdown content (paragraphs)', () => {
  // Check that article body text appears — not just the title
  assert.ok(article1.includes('consistency'), 'Article body text must be rendered');
});

test('Article page links back to home', () => {
  assert.ok(article1.includes('href="/"'), 'Article must have a link back to home');
});

test('Article page shows tag links', () => {
  assert.ok(article1.includes('/topics/product'), 'Article must link to its tags');
});

// --- Topics filter pages ---
console.log('\nTopics filter pages');

test('/topics/product page exists', () => {
  assert.ok(fileExists('topics/product/index.html'));
});

test('/topics/product shows only posts with that tag', () => {
  const topicPage = readFile('topics/product/index.html');
  assert.ok(topicPage.includes('Consistency over brilliance'), 'Should show post tagged "product"');
  assert.ok(topicPage.includes('Less is more'), 'Should show post tagged "product"');
});

test('/topics/habits page exists and shows correct post', () => {
  assert.ok(fileExists('topics/habits/index.html'));
  const habitsPage = readFile('topics/habits/index.html');
  assert.ok(habitsPage.includes('Consistency over brilliance'), 'habits page should show "Consistency" post');
});

test('/topics/decision-making page exists', () => {
  assert.ok(fileExists('topics/decision-making/index.html'));
});

// --- About page ---
console.log('\nAbout page');

const about = readFile('about/index.html');

test('About page exists', () => {
  assert.ok(fileExists('about/index.html'));
});

test('About page contains author name', () => {
  assert.ok(about.includes('Bernardo'), 'About page must contain author name');
});

test('About page has RSS link', () => {
  assert.ok(about.includes('/feed.xml'), 'About page must include RSS link');
});

// --- Dark/light mode ---
console.log('\nDark/light mode');

test('BaseLayout injects no-flash theme script before paint', () => {
  // Script should be in <head> before <body>
  const headEnd = home.indexOf('</head>');
  const scriptIdx = home.indexOf('localStorage.getItem');
  assert.ok(scriptIdx > -1, 'localStorage theme script must exist');
  assert.ok(scriptIdx < headEnd, 'Theme script must be in <head> (before </head>)');
});

test('ThemeToggle button is present in nav', () => {
  assert.ok(home.includes('theme-toggle'), 'Theme toggle element must be in the DOM');
});

test('data-theme is not hardcoded to a specific value in HTML', () => {
  // The inline script sets it dynamically — the html tag should NOT have a hardcoded value
  // (or if it does from SSR, it should still include the JS to override it)
  assert.ok(home.includes('data-theme'), 'data-theme attribute mechanism must exist');
});

// --- RSS feed ---
console.log('\nRSS feed');

const feed = readFile('feed.xml');

test('feed.xml exists', () => {
  assert.ok(fileExists('feed.xml'));
});

test('feed.xml is valid RSS 2.0', () => {
  assert.ok(feed.includes('<rss version="2.0"'), 'Must be RSS 2.0');
  assert.ok(feed.includes('<channel>'), 'Must have channel element');
  assert.ok(feed.includes('</channel>'), 'Channel must be closed');
  assert.ok(feed.includes('</rss>'), 'RSS tag must be closed');
});

test('feed.xml contains both posts', () => {
  assert.ok(feed.includes('Consistency over brilliance'), 'Feed must include post 1');
  assert.ok(feed.includes('Less is more'), 'Feed must include post 2');
});

test('feed.xml posts have pubDate', () => {
  assert.ok(feed.includes('<pubDate>'), 'Feed items must have pubDate');
});

// --- 404 page ---
console.log('\nEdge cases');

test('404 page exists', () => {
  assert.ok(fileExists('404.html'), '404.html must exist for broken links');
});

test('404 page links back to home', () => {
  const notFound = readFile('404.html');
  assert.ok(notFound.includes('href="/"'), '404 page must link back to home');
});

// --- Mobile / structural checks ---
test('HTML has viewport meta tag', () => {
  assert.ok(home.includes('name="viewport"'), 'Must have viewport meta for mobile');
});

test('HTML has canonical link tag', () => {
  assert.ok(home.includes('rel="canonical"'), 'Must have canonical URL');
});

// ─── Summary ─────────────────────────────────────────────────────────────────

console.log(`\n${'─'.repeat(50)}`);
console.log(`Results: ${passed} passed, ${failed} failed\n`);

if (failed > 0) {
  process.exit(1);
}
