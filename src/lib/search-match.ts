export function normalizeSearch(value: string): string {
  return value.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ').trim().replace(/\s+/g, ' ');
}

function distance(a: string, b: string): number {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    row = next;
  }
  return row[b.length];
}

// A negative score means no match. Higher scores appear first.
export function searchScore(query: string, text: string, title = ''): number {
  const q = normalizeSearch(query);
  if (!q) return 0;
  const hay = normalizeSearch(text);
  const heading = normalizeSearch(title);
  const compact = q.replace(/ /g, '');
  if (heading === q || heading.replace(/ /g, '') === compact) return 100;
  const words = hay.split(' ');
  if (hay.split(' ').join('').includes(compact) && compact.length >= 3) return 65;
  let score = heading.includes(q) ? 40 : 0;
  for (const term of q.split(' ')) {
    if (words.includes(term)) { score += 10; continue; }
    if (words.some(word => word.startsWith(term))) { score += 7; continue; }
    if (/\d/.test(term)) return -1;
    const tolerance = term.length >= 8 ? 2 : term.length >= 4 ? 1 : 0;
    if (tolerance && words.some(word => Math.abs(word.length - term.length) <= tolerance && distance(term, word) <= tolerance)) {
      score += 2;
      continue;
    }
    return -1;
  }
  return score;
}
