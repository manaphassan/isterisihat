# KitaSihat

KitaSihat ialah panduan kesihatan intim dalam bahasa Melayu untuk pembaca di Malaysia. Kisah pasangan dan ilustrasi anatomi membantu pembaca memahami perubahan tubuh dan membincangkan hal peribadi dengan pasangan.

[Layari KitaSihat](https://isteri.suamisihat.myds.me/) · [Cari bantuan di Malaysia](https://isteri.suamisihat.myds.me/bantuan/) · [Panduan penyumbang](#panduan-penyumbang)

> **Jika anda dalam bahaya atau cedera parah di Malaysia, hubungi 999** untuk bantuan polis atau ambulans. [Halaman Bantuan](https://isteri.suamisihat.myds.me/bantuan/) menyenaraikan talian sokongan emosi, perkhidmatan perlindungan dan tempat mendapatkan rawatan selepas serangan seksual. Anda boleh membacanya tanpa log masuk atau mengisi borang.

## Pilih panduan

**IsteriSihat** mengikuti perjalanan Aisyah dari zaman kanak-kanak hingga usia lanjut. Baca kisahnya mengikut peringkat umur atau pilih topik seperti haid, kehamilan dan kesakitan ketika hubungan intim.

**SuamiSihat** bermula dengan kisah Farid dan Nadia. Mengapa keinginan untuk bersama kadangkala berbeza antara pasangan? Bagaimana hendak memulakan perbualan tentangnya? Panduan ini turut menerangkan anatomi dan kesihatan seksual lelaki. **Bab dan rajah SuamiSihat masih dalam bentuk draf dan belum disemak oleh doktor.**

Maklumat di KitaSihat bertujuan untuk pendidikan umum dan tidak menggantikan pemeriksaan atau nasihat perubatan. Jika ada perkara yang membimbangkan anda, catat soalan untuk dibawa semasa berjumpa doktor.

### Jika anda berkongsi peranti

- **Mod Diskret** menukar tajuk tab kepada “Nota” dan mengaburkan ilustrasi sensitif. Alamat halaman masih kelihatan.
- **Keluar** membuka laman cuaca. Butang ini tidak memadam sejarah pelayar.

## Panduan penyumbang

KitaSihat menggunakan Astro 7 untuk menjana satu laman statik bagi kedua-dua panduan. Halaman utama (`/`) membolehkan pembaca memilih antara IsteriSihat (`/isteri/`) dan SuamiSihat (`/suami/`).

[Pelan pembangunan](tasks/plan.md) · [Senarai semak](tasks/todo.md) · [Peta modul](spec/capability-map.md) · [Spesifikasi panduan](spec/SPEC-guide.md) · [Spesifikasi bantuan](spec/SPEC-support.md)

### Pratonton tempatan

Gunakan Node.js `>=22.23.4` dan npm. Jalankan arahan berikut dari direktori utama projek:

```sh
npm ci
npm run dev -- --open
```

Astro membuka laman dalam pelayar dan mengemas kini paparan apabila anda menyimpan perubahan. Jika pelayar tidak terbuka, gunakan alamat yang tertera di terminal, biasanya [http://localhost:4321](http://localhost:4321). Tekan `Ctrl+C` untuk menghentikan pelayan.

### Bina dan uji laman

Ujian membaca fail yang dijana dalam `dist/`. Bina semula laman selepas membuat perubahan supaya ujian menyemak versi terkini.

```sh
npm run build
node --test tests/kitasihat.test.mjs
npm run preview
```

`npm run preview` memaparkan hasil binaan terakhir secara tempatan. Gunakan `npm run dev` jika anda mahu melihat perubahan semasa menyunting fail.

### Lokasi fail sumber

| Kandungan | Laluan laman | Fail dan direktori |
| --- | --- | --- |
| Halaman utama, bantuan dan dasar | `/`, `/bantuan/`, `/privasi/`, `/terma/` | `src/pages/`, `src/data/bantuan.ts` |
| Anatomi | `/anatomi/`, `/suami/anatomi/` | `src/components/anatomy/`, `src/pages/suami/anatomi.astro` |
| Topik IsteriSihat | `/topik/`, `/topik/<slug>/`, `/dewasa/topik/<slug>/` | `src/content/topik/`, `src/pages/topik/`, `src/pages/dewasa/topik/`, `src/lib/topik.ts` |
| Kisah Aisyah | `/kisah/`, `/kisah/<babak>/` | `src/pages/kisah/`, `src/content/*.mdx`, `src/components/story/`, `src/assets/photography/` |
| Teknik dan posisi | `/teknik/`, `/posisi/` | `src/pages/teknik/`, `src/pages/posisi/`, `src/data/` |
| Topik dan bab SuamiSihat | `/suami/topik/`, `/suami/kisah/…` | `src/content/kisah/`, `src/pages/suami/`, `src/lib/suami.ts` |

Susun atur bersama berada di `src/layouts/`, komponen navigasi di `src/components/site/` dan tetapan reka bentuk di `src/styles/tokens.css`.

### Status editorial SuamiSihat

[Indeks editorial](spec/kandungan.md) menetapkan nombor dan tajuk bagi 12 bahagian, masing-masing dengan lima bab. Setakat ini, **25 daripada 60 bab** tersedia sebagai draf.

| Bahagian | Bab | Watak atau fokus |
| --- | --- | --- |
| I | 01–05 | Aiman dan Hani |
| II | 06–10 | Farid dan Nadia serta Hakim dan Mira |
| III | 11–15 | Amir dan Sara |
| IV | 16–20 | Farid dan Nadia serta Hakim dan Mira |
| V | 21–25 | Kesihatan seksual, pencegahan jangkitan dan batas persetujuan |

Halaman `/suami/topik/` hanya memautkan bab yang tersedia. Prolog Farid membawa pembaca terus ke Bab 17.

#### Menambah bab

1. Semak nombor dan tajuk bab dalam indeks editorial. `src/lib/suami.ts` menyemak padanan dengan indeks dan menyusun navigasi mengikut nombor bab.
2. Cipta satu fail MDX dalam `src/content/kisah/`. Pilih nama fail kekal dalam format `kebab-case` dan ikut struktur Bab 01, termasuk `semakan`, `rujukan` dan `Cite`.
3. Padankan setiap ID petikan dengan `src/data/rujukan.json`. Kekalkan label draf sehingga nama penyemak klinikal dan tarikh semakan disahkan. Pengesahan sumber sahaja bukan kelulusan doktor.

#### Semakan sebelum penerbitan

- Pastikan `/bantuan/` boleh dibaca tanpa JavaScript.
- Uji pautan bernombor dan petunjuk bagi keempat-empat rajah SVG (15 label) di `/suami/anatomi/` dengan papan kekunci dan tanpa JavaScript.
- Jangan terbitkan draf atau atlas sehingga semakan klinikal, ketepatan anatomi, sumber dan sebarang dakwaan undang-undang selesai. Jangan jana foto atau terbitkan kandungan secara automatik.

### Penerbitan ke SSNAS

> **Skrip menerbitkan seluruh laman**, termasuk perubahan tempatan yang belum direkodkan dalam Git. `noindex` dan pengesahan umur dalam pelayar tidak menyekat akses. Hentikan penerbitan jika senarai fail mengandungi draf yang belum diluluskan atau halaman yang tidak dijangka.

Gunakan shell POSIX, `rsync` dan akses SSH tanpa interaksi melalui port `2222`. Sahkan kunci hos terlebih dahulu. Web Station memaparkan kandungan `/volume1/web/isterisihat/` terus pada alamat utama laman. Jangan muat naik repositori atau maklumat log masuk.

| Langkah | Arahan | Kesan |
| --- | --- | --- |
| Semak perubahan | `npm run deploy` | Membina laman dan menyenaraikan perubahan `rsync` tanpa memuat naik fail. |
| Terbitkan selepas kelulusan | `npm run deploy -- --apply` | Membina semula laman dan memuat naik aset sebelum HTML. |

Buat salinan sandaran versi semasa sebelum menerbitkan laman. [Skrip penerbitan](deploy.sh) tidak membuat sandaran automatik atau memadam fail pada pelayan. Bersihkan laluan lama secara berasingan.

Selepas penerbitan, bandingkan halaman dan aset yang disajikan melalui HTTPS dengan fail dalam `dist/`. Jika penerbitan gagal, pulihkan aset dahulu, kemudian HTML daripada salinan sandaran. Semak laluan baharu secara berasingan.

<details>
<summary>Arkib: cadangan animasi terdahulu</summary>

Angka ini merujuk kepada cadangan lama. Semak komponen yang masih digunakan sebelum menjadualkan kerja.

- 36 demonstrasi teknik dan 36 animasi suasana berulang
- 24 ilustrasi posisi dan 24 paparan terperinci
- 11 pengenalan kategori dan 3 urutan animasi mengikut tatalan

</details>
