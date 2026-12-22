import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { sep } from 'node:path';

const pages = new Map(readdirSync('dist', { recursive: true })
  .filter(file => file.endsWith('index.html'))
  .map(file => ['/' + file.slice(0, -'index.html'.length).replaceAll(sep, '/'), readFileSync(`dist/${file}`, 'utf8')]));
const main = path => pages.get(path).match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1];

test('KitaSihat menawarkan dua panduan sahaja', () => {
  const choices = main('/').match(/<nav\b[^>]*aria-labelledby="pilihan"[^>]*>([\s\S]*?)<\/nav>/)[1];
  assert.deepEqual([...choices.matchAll(/href="([^"]+)"/g)].map(m => m[1]), ['/suami/', '/isteri/']);
});

test('Pautan dan sasaran dalaman, bantuan serta keluar tanpa skrip', () => {
  for (const [path, html] of pages) {
    const header = html.match(/<header\b[\s\S]*?<\/header>/)[0];
    assert.match(header, /href="\/bantuan\/"/, path);
    assert.match(header, /<a\b[^>]*href="https:\/\/www.met.gov.my\/"[^>]*rel="noreferrer"/, path);
    for (const [, href] of html.matchAll(/<a\b[^>]*\shref="([/#][^"]*)"/g)) {
      const url = new URL(href, `https://test.invalid${path}`);
      const target = pages.get(url.pathname.replace(/\/?$/, '/'));
      assert.ok(target, `${path} → ${href}`);
      if (url.hash) assert.ok(target.includes(`id="${decodeURIComponent(url.hash.slice(1))}"`), `${path} → ${href}`);
    }
  }
});

test('Bahagian I–V: draf lengkap, rujukan dan navigasi dua hala', () => {
  const index = main('/suami/topik/');
  const chapters = ['kenali-zakar-sendiri', 'buah-zakar-sebelah-lebih-rendah', 'saiz-zakar',
    'ereksi-waktu-pagi', 'apa-berlaku-ketika-ejakulasi', 'seks-keperluan-lelaki',
    'kekerapan-hubungan-seks', 'suami-lebih-menginginkan-seks',
    'isteri-lebih-menginginkan-seks', 'testosteron-dan-kehilangan-nafsu',
    'masturbasi-dan-kawalan-diri', 'onani-selepas-berkahwin', 'pornografi-bukan-pendidikan-seks',
    'fantasi-dan-kehidupan-sebenar', 'mahu-berhenti-tetapi-tidak-tahu-bagaimana',
    'adakah-seks-sekadar-selak-henjut-dan-pancut', 'abang-dah-habis-saya-pula',
    'orgasme-lelaki-dan-wanita', 'posisi-hubungan-intim-keselesaan-dan-keselamatan',
    'keintiman-tanpa-penetrasi-dan-kehidupan-selepas-seks',
    'seks-oral-dan-risiko-jangkitan', 'seks-anal-anatomi-dan-risiko-kecederaan',
    'alat-bantuan-seksual-dewasa', 'fantasi-fetish-dan-batas-persetujuan',
    'hubungan-sesama-lelaki-dan-kesihatan-seksual',
  ].map(slug => `/suami/kisah/${slug}/`);
  for (const [i, path] of chapters.entries()) {
    assert.ok(pages.has(path) && index.includes(path), path);
    const article = main(path);
    assert.equal(article.match(/<h1\b[^>]*><small\b[^>]*>Bab (\d+)<\/small>/)?.[1], String(i + 1).padStart(2, '0'), path);
    assert.match(article, /Draf · belum disemak doktor/);
    assert.match(pages.get(path), /noindex/);
    assert.ok(article.match(/<h2\b/g)?.length >= 10, path);
    if ([22, 23, 25].includes(i + 1)) {
      const skip = article.match(/href="#([^"]+)"[^>]*>Langkau kisah<\/a>/)?.[1];
      const headings = [...article.matchAll(/<h2\b[^>]*\bid="([^"]+)"/g)];
      assert.ok(skip && skip === headings[1]?.[1], path);
    }
    const citations = [...article.matchAll(/href="#(ruj-[^"]+)"/g)].map(m => m[1]);
    const references = [...article.matchAll(/\sid="(ruj-[^"]+)"/g)].map(m => m[1]);
    assert.ok(citations.length > 0, path);
    assert.deepEqual(new Set(citations), new Set(references), path);
    const nav = article.match(/<nav\b[^>]*aria-label="Bab yang tersedia"[\s\S]*?<\/nav>/)[0];
    if (i > 0) assert.ok(nav.includes(chapters[i-1]), path);
    if (i < chapters.length-1) assert.ok(nav.includes(chapters[i+1]), path);
  }
});

test('Indeks editorial, atlas dan dua bacaan daripada prolog', () => {
  const index = main('/suami/topik/');
  assert.equal(index.match(/<details\b/g).length, 12);
  assert.equal(index.match(/<li\b/g).length, 60);
  assert.equal(main('/suami/anatomi/').match(/<summary\b[^>]*id="bahagian-/g).length, 15);
  for (const slug of ['kenali-zakar-sendiri', 'abang-dah-habis-saya-pula']) {
    const path = `/suami/kisah/${slug}/`;
    assert.ok(main('/suami/').includes(path) && index.includes(path));
    assert.match(main(path), /Draf · belum disemak doktor/);
    assert.match(main(path), /href="#ruj-/);
    assert.match(pages.get(path), /noindex/);
  }
});
