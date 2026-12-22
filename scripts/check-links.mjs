import fs from 'node:fs/promises';

const CONCURRENCY = 6;
const TIMEOUT_MS = 12000;

async function collectUrls() {
  const sources = new Map();
  const add = (url, label) => {
    if (!url || !/^https?:\/\//i.test(url)) return;
    const clean = url.split('#')[0];
    if (!sources.has(clean)) sources.set(clean, []);
    sources.get(clean).push(label);
  };

  const syllabuses = JSON.parse(await fs.readFile('src/data/cuet-pg-syllabuses.json', 'utf8'));
  for (const [code, url] of Object.entries(syllabuses)) {
    add(url, `syllabus:${code}`);
  }

  const papers = JSON.parse(await fs.readFile('src/data/cuet-pg-papers.json', 'utf8'));
  for (const entry of papers) {
    if (entry.paperUrl) add(entry.paperUrl, `paper:${entry.code}:${entry.year}`);
    if (entry.keyUrl) add(entry.keyUrl, `key:${entry.code}:${entry.year}`);
  }

  const docs = JSON.parse(await fs.readFile('src/data/nta-pg-documents.json', 'utf8'));
  for (const [key, url] of Object.entries(docs)) {
    add(url, `doc:${key}`);
  }

  const uniSource = await fs.readFile('src/data/featured-universities.ts', 'utf8');
  for (const match of uniSource.matchAll(/short:\s*'([^']+)'[\s\S]*?source:\s*'([^']+)'/g)) {
    add(match[2], `university:${match[1]}`);
  }

  const readingSource = await fs.readFile('src/data/subject-reading.ts', 'utf8');
  for (const match of readingSource.matchAll(/source:\s*'([^']+)'[\s\S]*?url:\s*'([^']+)'/g)) {
    const slug = match[1].toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    add(match[2], `reading:${slug}`);
  }

  return sources;
}

async function checkUrl(url) {
  const tryFetch = async (method, headers = {}) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const res = await fetch(url, {
        method,
        redirect: 'follow',
        headers: { 'user-agent': 'SSF-CUET-Desk-LinkCheck/1.0', ...headers },
        signal: controller.signal,
      });
      return { ok: res.ok, status: res.status };
    } finally {
      clearTimeout(timer);
    }
  };

  try {
    const head = await tryFetch('HEAD');
    if (head.ok) return head;
    if ([403, 405, 501].includes(head.status)) {
      return await tryFetch('GET', { Range: 'bytes=0-0' });
    }
    return head;
  } catch (err) {
    try {
      return await tryFetch('GET', { Range: 'bytes=0-0' });
    } catch (fallbackErr) {
      return { ok: false, status: fallbackErr.name === 'AbortError' ? 'TIMEOUT' : fallbackErr.message };
    }
  }
}

const urlMap = await collectUrls();
const urls = [...urlMap.keys()];
console.log(`Checking ${urls.length} unique external URLs...`);

const broken = [];
let index = 0;

async function worker() {
  while (index < urls.length) {
    const url = urls[index++];
    const result = await checkUrl(url);
    if (!result.ok) {
      broken.push({ url, status: result.status, refs: urlMap.get(url) });
      console.error(`FAIL [${result.status}] ${url} (${urlMap.get(url).join(', ')})`);
    }
  }
}

await Promise.all(Array.from({ length: Math.min(CONCURRENCY, urls.length) }, worker));

if (broken.length) {
  console.error(`\nFound ${broken.length} broken or unreachable link(s) out of ${urls.length}.`);
  process.exit(1);
}

console.log(`All ${urls.length} external links responded OK.`);
