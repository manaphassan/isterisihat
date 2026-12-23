import { copyFileSync, lstatSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';

// Serve only a completed snapshot, never the working tree or a live build folder.
const assets = new Set(['favicon.ico', 'favicon.svg', 'logo_isterisihat.svg']);
const files = [];
function collect(dir = '') {
  const path = join('dist', dir);
  if (!lstatSync(path).isDirectory()) throw new Error(`Bukan direktori: ${path}`);
  for (const entry of readdirSync(path, { withFileTypes: true })) {
    const file = dir + entry.name;
    if (entry.isDirectory() && !entry.name.startsWith('.')) {
      collect(file + '/');
    } else if (entry.isFile() && (assets.has(file) || /^(?:[a-z0-9-]+\/)*index\.html$/.test(file) ||
      /^_astro\/[^./][^/]*\.(?:avif|webp|jpg|png|svg|js|css|woff2)$/.test(file))) {
      files.push(file);
    } else {
      throw new Error(`Fail tidak dijangka dalam binaan: ${file}`);
    }
  }
}
collect();
if (!files.includes('index.html')) throw new Error('dist/index.html tiada');
mkdirSync('.staging', { recursive: true });
if (!lstatSync('.staging').isDirectory()) throw new Error('Direktori staging tidak sah');
const snapshot = mkdtempSync(resolve('.staging', 'review-'));
let pages = 0;
try {
  for (const file of files) {
    const source = join('dist', file);
    const target = join(snapshot, file);
    mkdirSync(dirname(target), { recursive: true });
    if (!file.endsWith('.html')) {
      copyFileSync(source, target);
      continue;
    }
    const html = readFileSync(source, 'utf8');
    if (!html.includes('<head>')) throw new Error(`HTML tidak lengkap: ${file}`);
    const robots = '<meta name="robots" content="noindex, nofollow, noarchive">';
    writeFileSync(target, html.replace(/<meta name="robots"[^>]*>/gi, '').replace('<head>', '<head>' + robots));
    pages++;
  }
} catch (error) {
  rmSync(snapshot, { recursive: true, force: true });
  throw error;
}
console.log(`Pratonton tempatan: ${pages} halaman, ${files.length} fail. Tiada muat naik.`);
console.log(snapshot);
