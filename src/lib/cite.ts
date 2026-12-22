/** "Eric Hare", "Heike Hofmann" becomes "E. Hare and H. Hofmann". */
export function citeAuthors(authors: readonly string[]): string {
  const short = authors.map((name) => {
    const parts = name.split(' ');
    const last = parts.pop() ?? '';
    return [...parts.map((part) => `${part[0]}.`), last].join(' ');
  });
  if (short.length < 2) return short.join('');
  return `${short.slice(0, -1).join(', ')} and ${short[short.length - 1]}`;
}

export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
