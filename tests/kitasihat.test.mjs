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

test('Carian menyenaraikan 80 bacaan tanpa pautan pendua', () => {
  const search = main('/carian/');
  const links = [...search.matchAll(/href="(\/(?:suami\/kisah|kisah|(?:dewasa\/)?topik)\/[^/"#]+\/)"/g)].map(m => m[1]);
  const expected = [...pages.keys()].filter(path => /^\/(?:suami\/kisah|kisah|(?:dewasa\/)?topik)\/[^/]+\/$/.test(path));
  assert.equal(links.length, 80);
  assert.deepEqual(links.sort(), expected.sort());
  assert.equal(search.match(/18\+/g)?.length, 5);
  assert.match(pages.get('/carian/'), /noindex/);
  assert.doesNotMatch(search, /<form\b/);
  for (const [path, html] of pages) assert.ok(html.includes('href="/carian/"'), path);
});

test('Glosari: 100 istilah A–Z dengan sumber, bacaan dan pautan carian', () => {
  const terms = JSON.parse(readFileSync('src/data/glosari.json', 'utf8'));
  const sources = JSON.parse(readFileSync('src/data/rujukan.json', 'utf8'));
  const glossary = main('/glosari/');
  assert.match(pages.get('/glosari/'), /data-publication="draft"/);
  assert.match(pages.get('/glosari/'), /noindex/);
  assert.equal(new Set(terms.map(t => t.id)).size, 100);
  assert.equal(new Set(terms.map(t => t.kategori)).size, 10);
  const articles = [...glossary.matchAll(/<article id="([^"]+)"[\s\S]*?<\/article>/g)];
  assert.equal(articles.length, terms.length);
  assert.deepEqual(articles.map(m => m[1]), [...terms].sort((a, b) => a.istilah.localeCompare(b.istilah, 'ms')).map(t => t.id));
  for (const [html, id] of articles) {
    const term = terms.find(t => t.id === id);
    const source = sources.find(s => s.id === term.rujukan);
    assert.ok(source?.url && html.includes(source.url), id);
    assert.ok(html.includes(`href="${term.bacaan}"`) && pages.has(term.bacaan), id);
    assert.match(html, /Draf · belum disemak doktor/, id);
    assert.ok(main('/carian/').includes(`href="/glosari/#${id}"`), id);
  }
});

test('Kisah Aisyah: enam babak, urutan bacaan dan laluan bantuan', () => {
  const stages = ['anak', 'remaja', 'dewasa-muda', 'ibu', 'matang', 'opah'];
  const paths = stages.map(stage => `/kisah/${stage}/`);
  for (const [i, path] of paths.entries()) {
    assert.ok(pages.has(path) && main('/kisah/').includes(path) && main('/isteri/').includes(path), path);
    const story = main(path);
    assert.match(story, /Draf\s+belum disemak doktor/, path);
    const rail = pages.get(path).match(/<nav\b[^>]*id="stage-rail"[\s\S]*?<\/nav>/)[0];
    assert.deepEqual([...rail.matchAll(/href="([^"]+)"/g)].map(m => m[1]), paths, path);
    assert.deepEqual([...rail.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*aria-current="page"/g)].map(m => m[1]), [path]);
    const next = story.match(/<nav\b[^>]*aria-label="Bacaan seterusnya"[\s\S]*?<\/nav>/)[0];
    assert.ok(next.includes(`href="${paths[(i + 1) % paths.length]}"`), path);
    if (i < 2) assert.doesNotMatch(story, /href="\/dewasa\//, path);
  }
  assert.match(main('/kisah/dewasa-muda/'), /href="#dua-hentian-lagi"/);
  assert.match(main('/kisah/ibu/'), /href="#bila-perlu-bantuan-segera"/);
});

test('Ilustrasi dewasa: panduan keselamatan tanpa skor yang belum disahkan', () => {
  for (const [path, card, count] of [['/teknik/', 'data-technique', 36], ['/posisi/', 'data-position', 24]]) {
    const content = main(path);
    assert.equal(content.split(`${card}="`).length - 1, count, path);
    assert.equal(content.match(/<div\b[^>]*\bdata-playback\b/g)?.length, count + Number(path === '/teknik/'), path);
    for (const [animation] of content.matchAll(/<animate(?:Motion|Transform)?\b[^>]*>/g)) {
      assert.match(animation, /\sbegin="indefinite"/, path);
    }
    assert.match(content, /href="\/dewasa\/topik\/posisi\/"/, path);
    assert.doesNotMatch(content, /class="(?:tc-stat|pos-meter)"/, path);
  }
});

test('IsteriSihat: 14 artikel, petikan dan pengesahan umur', () => {
  const adult = new Set(['mainan', 'masturbasi', 'orgasme', 'posisi', 'seks-oral']);
  const topics = readdirSync('src/content/topik').filter(file => file.endsWith('.mdx'));
  assert.equal(topics.length, 14);
  for (const file of topics) {
    const slug = file.slice(0, -4);
    const gated = adult.has(slug);
    const path = `${gated ? '/dewasa' : ''}/topik/${slug}/`;
    assert.ok(pages.has(path) && main('/topik/').includes(path), path);
    const article = main(path);
    assert.match(article, /Draf · belum disemak doktor/, path);
    assert.equal(article.includes('data-age-gate'), gated, path);
    if (gated) assert.match(pages.get(path), /noindex/, path);
    const refs = [...article.matchAll(/<li\b[^>]*\bid="ruj-([^"]+)"/g)].map(m => m[1]);
    const citations = [...article.matchAll(/href="#ruj-([^"]+)"[^>]*aria-label="Rujukan (\d+)"/g)];
    assert.ok(citations.length > 0, path);
    assert.deepEqual(new Set(citations.map(m => m[1])), new Set(refs), path);
    for (const [, id, number] of citations) assert.equal(refs[Number(number) - 1], id, path);
  }
});

test('Bahagian I–XII: 60 draf lengkap, rujukan dan navigasi dua hala', () => {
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
    'apa-beza-hubungan-seks-dengan-rogol', 'perkahwinan-bukan-persetujuan-sepanjang-hayat',
    'apabila-pasangan-diam-takut-atau-mengalah', 'bawah-umur-grooming-dan-eksploitasi-seksual',
    'apabila-aku-sedar-aku-pernah-melanggar-batas-pasangan',
    'ya-lelaki-juga-boleh-menjadi-mangsa-rogol', 'apabila-pelakunya-seorang-wanita',
    'kalau-tubuh-aku-memberikan-reaksi-adakah-aku-bersetuju',
    'trauma-zaman-kanak-kanak-yang-dibawa-hingga-dewasa', 'bagaimana-hendak-mendapatkan-semula-rasa-selamat',
    'mati-pucuk-bukan-bermakna-mati-kejantanan', 'ejakulasi-pramatang', 'sukar-mencapai-orgasme',
    'zakar-bengkok-sakit-dan-perubahan-bentuk', 'ubat-kuat-jamu-minyak-dan-janji-palsu',
    'air-mani-air-mazi-dan-sperma', 'banyak-air-mani-bermakna-lebih-subur',
    'kenapa-kami-masih-belum-mempunyai-anak', 'kondom-perancangan-keluarga-dan-vasektomi',
    'menjadi-ayah-bermula-sebelum-anak-dilahirkan', 'cara-menjaga-kebersihan-zakar-dan-buah-zakar',
    'berkhatan-atau-tidak', 'gatal-bau-ruam-luka-dan-benjolan', 'hiv-dan-penyakit-jangkitan-seksual',
    'kanser-testis-zakar-dan-prostat', 'lelaki-bujang-dan-pengurusan-keinginan-seksual',
    'malam-pertama-yang-tidak-menjadi-seperti-dijangka', 'hubungan-intim-semasa-kehamilan-dan-selepas-bersalin',
    'pasangan-wanita-lebih-berusia-menopaus-dan-perubahan-tubuh', 'seks-selepas-usia-50-60-dan-70-tahun',
    'apa-sebenarnya-maksud-menjadi-seorang-lelaki', 'malu-dengan-tubuh-sendiri',
    'cemburu-curang-dan-mencari-pengesahan-melalui-seks',
    'bagaimana-seorang-ayah-bercakap-tentang-pendidikan-seksual-dengan-anak',
    'aku-bukan-sekadar-zakar-prestasi-atau-kemampuan-mendapatkan-anak',
  ].map(slug => `/suami/kisah/${slug}/`);
  const listed = [...index.matchAll(/<li\b[^>]*>\s*<a\b[^>]*href="([^"]+)"/g)].map(m => m[1]);
  assert.equal(chapters.length, 60);
  assert.deepEqual(listed, chapters);
  for (const [i, path] of chapters.entries()) {
    assert.ok(pages.has(path), path);
    const article = main(path);
    assert.equal(article.match(/<h1\b[^>]*><small\b[^>]*>Bab (\d+)<\/small>/)?.[1], String(i + 1).padStart(2, '0'), path);
    assert.match(article, /Draf · belum disemak doktor/);
    assert.match(pages.get(path), /noindex/);
    assert.ok(article.match(/<h2\b/g)?.length >= 10, path);
    const chapter = i + 1;
    if ((chapter >= 26 && chapter <= 35) || [22, 23, 25, 49, 57, 58, 59, 60].includes(chapter) || article.includes('Langkau kisah')) {
      const skip = article.match(/href="#([^"]+)"[^>]*>Langkau kisah<\/a>/)?.[1];
      const headings = [...article.matchAll(/<h2\b[^>]*\bid="([^"]+)"/g)];
      assert.ok(skip && skip === headings[1]?.[1], path);
      assert.match(article.split('</header>')[0], /href="\/bantuan\/"/, path);
    }
    const citations = [...article.matchAll(/href="#(ruj-[^"]+)"/g)].map(m => m[1]);
    const references = [...article.matchAll(/\sid="(ruj-[^"]+)"/g)].map(m => m[1]);
    assert.ok(citations.length > 0, path);
    assert.deepEqual(new Set(citations), new Set(references), path);
    const nav = article.match(/<nav\b[^>]*aria-label="Bab yang tersedia"[\s\S]*?<\/nav>/)[0];
    const neighbours = [...nav.matchAll(/href="(\/suami\/kisah\/[^"/]+\/)"/g)].map(m => m[1]);
    assert.deepEqual(neighbours, [chapters[i - 1], chapters[i + 1]].filter(Boolean), path);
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
