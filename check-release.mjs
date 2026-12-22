import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// Check the actual upload, including static pages outside Astro collections.
const pages = readdirSync('dist', { recursive: true }).filter(file => /\.html?$/i.test(file));
const blocked = pages.filter(file => {
  const html = readFileSync(join('dist', file), 'utf8');
  return !/^\s*<!doctype html>\s*<html\s[^>]*\bdata-publication="reviewed"[\s>]/i.test(html);
});

if (!pages.includes('index.html') || blocked.length) {
  console.error('Penerbitan disekat: binaan tidak lengkap atau halaman belum diluluskan. Tiada fail dihantar.');
  console.error(`${blocked.length}/${pages.length} halaman belum diluluskan.`);
  for (const file of blocked) console.error(`- ${file}`);
  process.exitCode = 1;
}
