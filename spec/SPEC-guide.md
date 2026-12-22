# SuamiSihat V1 — guide (cadangan)

## Objektif
Panduan kesihatan seksual untuk lelaki dewasa dan pasangan dalam Bahasa Melayu Malaysia. Pembaca boleh membaca secara berurutan, memilih persoalan tertentu atau terus ke [bantuan](SPEC-support.md). Skop penuh dipetakan dalam [peta modul](capability-map.md).

## Pengalaman pembaca
KitaSihat di / menawarkan SuamiSihat dan IsteriSihat. Panduan SuamiSihat di /suami/ bermula dengan “Perkara yang lelaki jarang ceritakan.” dan prolog Farid. “Mula membaca” membuka bab 01, “Sambung kisah Farid” membuka bab 17, “Cari mengikut topik” membuka `/suami/topik/`. Setiap `/suami/kisah/[slug]/` mempunyai tajuk, nombor, pautan indeks, bab sebelumnya dan seterusnya jika ada. Tiada jalan buntu atau pautan ke kandungan yang belum tersedia.

Kekalkan susunan prolog → kisah → topik serta akses bantuan seperti IsteriSihat, tetapi gunakan navy #142B3B, teal #176B65 dan gading #FAF8F3. Tajuk serif, teks fakta sans-serif, lebar bacaan sekitar 65 aksara. Tiada fon luar yang menjejak pembaca.

## Teknologi dan arahan selepas projek disediakan
Astro ^7.5.1 dan @astrojs/mdx ^8.2.0 mengikut projek rujukan, Node 22.23.5, npm, HTML statik dan CSS. `npm install` untuk pemasangan awal, `npm run dev` untuk pembangunan, `npm run build` untuk mengesahkan kandungan, `npm run preview` untuk menyemak hasil. Tiada pelayan aplikasi atau pangkalan data diperlukan.

## Struktur dan gaya
- `src/content/kisah/`: satu MDX bagi setiap bab dalam [indeks editorial](kandungan.md). `src/content.config.ts` mengesahkan nombor, bahagian, tajuk, ringkasan, amaran jika perlu, rujukan dan semakan. Contoh nilai: `semakan: { status: draf }`.
- `src/data/rujukan.json`: sumber asal, penulis atau organisasi, tajuk, URL dan status pengesahan. Pengesahan sumber tidak sama dengan semakan klinikal.
- `src/pages/`, `src/layouts/StoryLayout.astro`, `src/components/story/` dan `src/styles/`: asingkan kandungan daripada navigasi dan gaya. Gunakan URL kebab-case yang stabil.
- Cerita fiksyen → apa yang berlaku → penjelasan perubatan → mitos dan fakta → perspektif pasangan jika sesuai dan selamat → tindakan → tanda amaran → soalan lazim → renungan → sumber. Untuk trauma, dahulukan keselamatan, beri amaran dan pautan melangkau cerita. Jangan paksa perspektif pelaku.

## Ujian dan syarat penerimaan
- Untuk V1 lengkap, binaan mesti mengesahkan 12 bahagian dengan lima bab setiap satu, nombor 01–60 unik, slug unik dan rujukan sah. Tajuk atau rangka kosong tidak dikira bab siap.
- Uji laluan prolog ke bab 17, indeks ke bab 01 dan 60, navigasi kedua-dua arah dan bantuan. Semak pautan dalaman pada hasil binaan.
- Uji pada 320px, 768px dan desktop, zum 200%, papan kekunci dan tanpa JavaScript. Tiada teks terpotong. Sasaran WCAG 2.2 AA, fokus jelas dan gerakan minimum mengikut tetapan pengguna.
- Pratonton tempatan melabel draf. Penerbitan awam memerlukan rujukan disahkan, penyemak sebenar, tarikh semakan serta semakan undang-undang untuk tuntutan perundangan. Tiada penerbitan automatik.

## Batas
Sentiasa bezakan fakta, nilai peribadi dan undang-undang. Bincangkan individu bawah umur hanya dari sudut perlindungan dan pendidikan keselamatan. Gunakan ilustrasi anatomi klinikal bukan fotorealistik dengan alternatif teks. Jangan reka testimoni, diagnosis atau kelayakan penyemak. Minta persetujuan sebelum menambah analitik, storan atau kebergantungan baharu. Atlas, carian soalan, kad mitos dan modul lain kekal dalam skop projek tetapi diasingkan daripada spesifikasi bacaan ini.
