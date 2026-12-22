# KitaSihat

KitaSihat ialah panduan kesihatan intim dalam bahasa Melayu untuk pembaca di Malaysia. Melalui kisah pasangan, ilustrasi dan penerangan ringkas, anda boleh belajar tentang perubahan tubuh dan mencari cara untuk membincangkan hal peribadi dengan pasangan.

[Layari IsteriSihat](https://isteri.suamisihat.myds.me/) · [Dapatkan bantuan di Malaysia](https://isteri.suamisihat.myds.me/bantuan/)

## Apa yang ingin anda tahu?

**IsteriSihat** mengikuti perjalanan Aisyah dari zaman kanak-kanak hingga usia lanjut. Anda boleh membaca kisahnya mengikut peringkat umur atau terus memilih topik seperti haid, kehamilan dan kesakitan ketika hubungan intim.

**SuamiSihat** bermula dengan kisah Farid dan Nadia. Mengapa keinginan untuk bersama kadangkala berbeza antara pasangan? Bagaimana hendak memulakan perbualan tentangnya? Panduan ini turut menerangkan anatomi dan kesihatan seksual lelaki. Bab dan rajah SuamiSihat masih dalam bentuk draf dan belum disemak oleh doktor.

## Menggunakan panduan ini

Anda boleh membaca sendiri atau memilih satu topik untuk dibincangkan bersama pasangan. Jika ada perkara yang membimbangkan anda, catat soalan untuk dibawa semasa berjumpa doktor. Maklumat di KitaSihat bertujuan untuk pendidikan umum dan tidak menggantikan pemeriksaan atau nasihat perubatan.

Jika anda berkongsi peranti, **Mod Diskret** menukar tajuk tab kepada “Nota” dan mengaburkan ilustrasi sensitif. Alamat halaman masih kelihatan. Butang **Keluar** membuka laman cuaca tanpa memadam sejarah pelayar.

## Jika anda perlukan bantuan

**Jika anda dalam bahaya atau cedera parah di Malaysia, hubungi 999** untuk mendapatkan bantuan polis atau ambulans.

[Halaman Bantuan](https://isteri.suamisihat.myds.me/bantuan/) menyenaraikan talian sokongan emosi, perkhidmatan perlindungan dan tempat mendapatkan rawatan selepas serangan seksual. Anda boleh membacanya tanpa log masuk atau mengisi borang.

## Untuk penyumbang

<details>
<summary>Panduan editorial, pembangunan dan penerbitan</summary>

[Pelan pembangunan](tasks/plan.md) · [Senarai semak](tasks/todo.md)

KitaSihat menggunakan Astro 7 untuk menjana satu laman statik bagi kedua-dua panduan. Halaman `/` menawarkan pilihan panduan. `/isteri/` mengekalkan prolog Aisyah dan laluan lama. `/suami/` bermula dengan Farid dan Nadia. Pastikan `/bantuan/` boleh dibaca tanpa JavaScript. Pengesahan umur dalam pelayar bukan kawalan akses.

### Draf SuamiSihat

- [Indeks editorial](spec/kandungan.md) ialah sumber nombor dan tajuk 12 bahagian × 5 bab. `/suami/topik/` hanya memautkan bab yang tersedia. 20 draf tersedia: Bahagian I (Bab 01–05, Aiman dan Hani), Bahagian II (Bab 06–10, Farid dan Nadia serta Hakim dan Mira), Bahagian III (Bab 11–15, Amir dan Sara) dan Bahagian IV (Bab 16–20, Farid dan Nadia serta Hakim dan Mira). Prolog Farid masih bersambung terus ke Bab 17.
- Tambah satu fail MDX berasingan dalam `src/content/kisah/` dengan nama kebab-case yang kekal. Ikut struktur Bab 01 termasuk `semakan`, `rujukan` dan `Cite`. `src/lib/suami.ts` menyemak padanan indeks dan menyusun navigasi mengikut nombor.
- `/suami/anatomi/` mengandungi empat rajah SVG dengan 15 label. Uji semua pautan nombor dan petunjuk dengan papan kekunci serta tanpa JavaScript.
- `noindex` tidak menyekat akses. Jangan terbitkan draf atau atlas sehingga semakan klinikal, anatomi, sumber dan sebarang dakwaan undang-undang selesai. Pengesahan sumber bukan kelulusan doktor. Tiada penjanaan foto atau penerbitan automatik.
- [Peta modul](spec/capability-map.md) · [Panduan](spec/SPEC-guide.md) · [Bantuan](spec/SPEC-support.md)

### Pembangunan tempatan

Gunakan Node.js `>=22.23.4` dan npm. Jalankan arahan berikut dari direktori utama projek:

```sh
npm ci
npm run dev      # local development; stop with Ctrl+C
npm run build    # generate dist/
node --test tests/kitasihat.test.mjs  # check the built routes
npm run preview  # serve the last build locally
```

### Lokasi fail

| Laluan | Fail sumber |
| --- | --- |
| `/`, `/anatomi/`, `/bantuan/`, `/privasi/`, `/terma/` | `src/pages/`, `src/components/anatomy/`, `src/data/bantuan.ts` |
| `/topik/`, `/topik/<slug>/`, `/dewasa/topik/<slug>/` | `src/content/topik/*.mdx`, `src/pages/topik/`, `src/pages/dewasa/topik/`, `src/lib/topik.ts` |
| `/kisah/`, `/kisah/<babak>/` | `src/pages/kisah/`, `src/content/*.mdx`, `src/components/story/`, `src/assets/photography/` |
| `/teknik/`, `/posisi/` | `src/pages/teknik/`, `src/pages/posisi/`, `src/data/` |

Susun atur bersama berada di `src/layouts/`, komponen navigasi di `src/components/site/` dan tetapan reka bentuk di `src/styles/tokens.css`. Pastikan ID petikan dalam MDX sepadan dengan `src/data/rujukan.json`. Kekalkan label draf sehingga nama penyemak klinikal dan tarikh semakan disahkan.

### Penerbitan ke SSNAS

Gunakan shell POSIX, rsync dan akses SSH tanpa interaksi ke SSNAS melalui port 2222. Sahkan kunci hos terlebih dahulu. Web Station memaparkan kandungan `/volume1/web/isterisihat/` terus pada alamat utama laman. Jangan muat naik repositori atau maklumat log masuk.

```sh
npm run deploy            # build and preview the rsync changes; no upload
npm run deploy -- --apply # rebuild and publish the full site after approval
```

Semak senarai fail dan buat salinan sandaran versi semasa sebelum menerbitkan laman. Kedua-dua arahan menggunakan semua perubahan tempatan, termasuk yang belum direkodkan dalam Git. Hentikan proses jika terdapat halaman yang tidak dijangka.

`deploy.sh` menghantar aset sebelum HTML. Proses ini berlaku secara berperingkat, tanpa sandaran automatik. Skrip tidak memadam fail pada pelayan. Bersihkan laluan lama secara berasingan.

Selepas penerbitan, bandingkan halaman HTTPS dan aset yang terjejas dengan `dist/`. Jika penerbitan gagal, pulihkan aset dahulu, kemudian HTML daripada salinan sandaran. Semak laluan baharu secara berasingan.

### Cadangan animasi terdahulu

Angka ini merujuk kepada cadangan lama. Semak komponen yang masih digunakan sebelum menjadualkan kerja.

- 36 demonstrasi teknik dan 36 animasi suasana berulang
- 24 ilustrasi posisi dan 24 paparan terperinci
- 11 pengenalan kategori dan 3 urutan animasi mengikut tatalan

</details>
