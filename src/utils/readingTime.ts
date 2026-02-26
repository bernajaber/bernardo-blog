/**
 * Estimate reading time for a block of text.
 * Average reading speed: 200 words per minute.
 */
export function readingTime(text: string): string {
  const wordsPerMinute = 200;
  const words = text.trim().split(/\s+/).length;
  const minutes = Math.max(1, Math.ceil(words / wordsPerMinute));
  return `${minutes} min read`;
}

/**
 * Format a Date object as "YYYY · MM" for the writing list.
 */
export function formatListDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  return `${year} · ${month}`;
}

/**
 * Format a Date object as "Month YYYY" for article headers.
 */
export function formatArticleDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  });
}
