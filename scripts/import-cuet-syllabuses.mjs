import fs from 'node:fs/promises';
const subjects = JSON.parse(await fs.readFile('src/data/cuet-pg-subjects.json', 'utf8'));
const codes = new Set(Object.values(subjects).flatMap(group => Object.values(group)));
const links = {};
for (const group of ['common', 'science', 'humanities', 'language']) {
  const html = process.argv.includes('--local')
    ? await fs.readFile('tmp/nta-syllabus-' + group + '.html', 'utf8')
    : await (await fetch('https://exams.nta.nic.in/cuet-pg/syllabus/' + group + '/')).text();
  for (const row of html.matchAll(/<tr>([\s\S]*?)<\/tr>/gi)) {
    const code = row[1].match(/<td>\s*([A-Z]{2}QP\d{2})\s*<\/td>/)?.[1];
    const url = row[1].match(/href="(https:\/\/[^"]+\.pdf)"/i)?.[1];
    if (code && url && codes.has(code)) links[code] = url.replace(/&amp;/g, '&');
  }
}
const missing = [...codes].filter(code => !links[code]);
if (missing.length) throw new Error('Missing NTA syllabus codes: ' + missing.join(', '));
await fs.writeFile('src/data/cuet-pg-syllabuses.json', JSON.stringify(links, null, 2) + '\n');
console.log('Saved', Object.keys(links).length, 'NTA syllabus links');
