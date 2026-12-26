// Checks the exported site in out/: every local link, asset and #anchor must resolve.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..', 'out');
if (!fs.existsSync(root)) {
  console.error('out/ not found. Run "npm run build" first.');
  process.exit(1);
}
const pages = fs.readdirSync(root, { recursive: true }).filter((f) => f.endsWith('.html'));
const html = new Map(pages.map((p) => [p, fs.readFileSync(path.join(root, p), 'utf8')]));
const toFile = (url) =>
  path.normalize(path.join(url, url.endsWith('/') ? 'index.html' : '')).replace(/^[\\/]/, '');
const errors = new Set();
for (const [page, source] of html) {
  for (const [, raw] of source.matchAll(/(?:href|src)="([/#][^"]*)"/g)) {
    if (raw.startsWith('//')) continue;
    const [beforeHash, id] = raw.split('#');
    const url = beforeHash.split('?')[0];
    const file = url ? toFile(url) : page;
    if (!fs.existsSync(path.join(root, file))) errors.add(`${page}: missing ${raw}`);
    else if (id && html.has(file) && !html.get(file).includes(`id="${id}"`))
      errors.add(`${page}: missing anchor ${raw}`);
  }
}
if (errors.size) {
  console.error([...errors].join('\n'));
  process.exitCode = 1;
} else console.log(`Checked ${pages.length} pages: local links, assets, and anchors resolve.`);
