# KitaSihat · Pelan pembangunan

[Senarai semak dan status tugas](todo.md) · 22 Disember 2026

Versi terdahulu IsteriSihat sudah diterbitkan di [SSNAS](https://isteri.suamisihat.myds.me/). Binaan terdahulu menghasilkan 29 halaman. Versi KitaSihat masih tempatan. Pembetulan ilustrasi Teknik disahkan melalui HTTPS dan direkodkan dalam `origin/main` (`bab6c20`). Semak perbezaan binaan dengan `npm run deploy` sebelum penerbitan seterusnya.

## Keutamaan KitaSihat

1. Halaman induk dengan dua pilihan setara, navigasi bersama dan [bantuan](../spec/SPEC-support.md) tanpa halangan. Kekalkan semua URL IsteriSihat dan satu binaan Astro.
2. [SuamiSihat](../spec/SPEC-guide.md): mulakan dengan prolog Farid dan Nadia, bab 01 dan 17, indeks dan atlas. Bahagian I (01–05) kini lengkap sebagai draf bersama Aiman dan Hani. Bahagian II (06–10) meliputi keinginan, persetujuan, tekanan dan testosteron. Bahagian III (11–15) mengikuti Amir dan Sara dari persoalan tentang onani dan pornografi hingga lawatan ke klinik. Bahagian IV (16–20) membincangkan kepuasan, keselesaan dan keintiman. Bab 17 kekal sebagai sambungan prolog. Bahagian V (21–25) meliputi pencegahan jangkitan, kecederaan dan batas persetujuan. Bahagian VI–VII (26–35) membincangkan keganasan, perlindungan dan sokongan. Bahagian VIII–X (36–50) meliputi fungsi seksual, kesuburan dan kesihatan lelaki. Bahagian XI–XII (51–60) menyentuh perubahan sepanjang hayat, hubungan dan harga diri. Semua 60 bab masih draf. Utamakan semakan keselamatan, klinikal, sumber dan undang-undang Malaysia sebelum penerbitan. Bezakan nilai peribadi daripada penilaian klinikal dan jangan membuat diagnosis berdasarkan kekerapan semata-mata. Tulis satu kisah penuh setiap kali; uji navigasi, rujukan, keselamatan dan pengalaman membaca sebelum meneruskan.
3. Kembangkan kisah Amir, Syafiq, Azlan, Hakim, Ravi dan Rahman mengikut [indeks](../spec/kandungan.md). Untuk trauma, sediakan amaran dan cara melangkau; kandungan bawah umur terhad kepada keselamatan dan perlindungan.
4. [Modul bersama](../spec/capability-map.md): carian tempatan, Aku Normal Ke?, mitos, glosari, pandangan pasangan, Ruang Selamat dan pilihan bacaan. Jangan simpan carian atau jawapan peribadi secara lalai.

Setiap peringkat: `npm run build`, ujian pautan, telefon, papan kekunci, gerakan minimum dan tanpa skrip. Jangan terbitkan draf; semak sumber, anatomi dan pandangan klinikal dengan penyemak sebenar. Kerja foto Aisyah dijeda.

## Glosari dan ilustrasi

- `src/data/glosari.json` mengandungi istilah BM, padanan bahasa Inggeris, alias, kategori, maksud, satu ID sumber, pautan bacaan dan status semakan. ID menjadi pautan tetap `/glosari/#id`. Kekalkan ID ketika menyunting tajuk. Semak definisi dengan penyemak yang berkelayakan; padanan URL tidak bermaksud kelulusan klinikal.
- `/glosari/` dan `/carian/` menggunakan `src/lib/carian.ts` untuk padanan kata setempat. Senarai A–Z dan sumber boleh dibaca tanpa JavaScript. Jangan simpan carian. Pautan ke istilah tertentu boleh muncul dalam sejarah pelayar.
- `IllustrationControls.astro` mengawal SVG Teknik dan Posisi, termasuk jeda di luar paparan. Gerakan dikurangkan bermula dengan ilustrasi pegun; tanpa JavaScript, animasi SVG tidak bermula. Rajah pendidikan bertindak balas pada pilihan pembaca. Uji dengan `tests/illustrations.cjs` seperti dalam [senarai semak](todo.md).

## Carian dan perlindungan penerbitan

- `/carian/` menggunakan tajuk, ringkasan, label bab dan kata kunci pilihan. Senarai dijana semasa binaan dan ditapis dalam pelayar. Carian ini bukan carian teks penuh atau alat diagnosis. Tanpa JavaScript, gunakan fungsi cari pelayar. Tiada kata carian dihantar dalam URL atau disimpan oleh laman.
- `npm run build` dan `npm run preview` kekal untuk semakan tempatan. Jalankan `node check-release.mjs` untuk menyemak `dist/` tanpa menghubungi pelayan. `npm run deploy` dan `npm run deploy -- --apply` menjalankan semakan yang sama sebelum `rsync`. Kedua-duanya berhenti jika ada HTML tanpa penanda `data-publication="reviewed"` atau halaman utama tiada. Jangan salin `dist/` secara manual.
- Bab dan artikel memerlukan `semakan.status: disemak`, nama penyemak, tarikh dan sekurang-kurangnya satu rujukan, semuanya disahkan. Halaman lain, termasuk kisah, indeks dan hasil carian, tidak diluluskan secara lalai. Hanya tetapkan `reviewed` pada susun atur selepas kandungan dan semua pautan berkaitan diluluskan. Semakan ini tidak menggantikan kelulusan klinikal, undang-undang atau semakan fail pada pelayan lama.
- Uji dengan `node --test tests/kitasihat.test.mjs tests/release.test.mjs` selepas binaan. Ujian pelayar dan langkah pemasangan Playwright terdapat dalam [senarai semak](todo.md).

## Pratonton persendirian melalui Tailscale Serve

1. Jalankan `npm run stage:prepare` dari akar projek sebagai pengguna biasa. Skrip membina laman dan mencetak laluan mutlak salinan baharu dalam `.staging/`. Ia tidak memuat naik fail. Uji dengan `node --test tests/stage.test.mjs`.
2. Dalam PowerShell Administrator, jalankan `tailscale serve status` dan `tailscale funnel status`. Pastikan port 8443 belum digunakan dan polisi tailnet hanya membenarkan pembaca yang diluluskan. Akses melalui identiti dan peranti Tailscale, bukan kata laluan laman. Arahan `noindex` bukan kawalan akses.
3. Jalankan `tailscale serve --bg --https=8443` diikuti laluan mutlak folder `review-…` yang dicetak tadi, dalam tanda petik. Jangan kongsi akar projek, seluruh `.staging/`, pelayan pembangunan atau `dist/`. Jangan gunakan Funnel. Nama hos sijil HTTPS mungkin disenaraikan dalam log ketelusan sijil awam.
4. Semak URL daripada `tailscale serve status` menggunakan peranti lain yang dibenarkan. Semak juga bahawa peranti di luar tailnet tidak boleh membukanya. Komputer hos perlu hidup dan bersambung. Salinan tidak dikemas kini apabila anda menyunting projek.
5. Hentikan pratonton khusus ini dengan `tailscale serve --https=8443 off` dan sahkan status sebelum membuang salinan lama. Untuk menyemak versi baharu, ulang langkah di atas. Penerbitan awam masih tertakluk pada `check-release.mjs`.

## Semakan editorial IsteriSihat dan Kisah Aisyah

Semakan editorial selesai untuk [SuamiSihat](audit-suami.md), [IsteriSihat](audit-isteri.md) dan [Kisah Aisyah serta keselarasan dua panduan](audit-aisyah.md). Langkah seterusnya ialah semakan manusia dalam langkah 4. Kekalkan jeda foto dan asingkan kelulusan penerbitan daripada semakan editorial.

1. **Uji kaedah semakan pada dua artikel.** Mulakan dengan `orgasme.mdx` dan `kehamilan.mdx`. Catat dakwaan, populasi kajian, tempoh pengukuran jika berkaitan, sumber asal dan keputusan suntingan. Jika bukti tidak mencukupi, gugurkan angka atau tandakan untuk semakan. Jangan gantikan angka secara automatik dengan anggaran daripada populasi lain.
2. **Semak baki 12 artikel** mengikut kumpulan dalam [senarai semak](todo.md). Dahulukan keselamatan dan tanda amaran. Semak kesan perubahan rujukan bersama pada kedua-dua panduan. Ulang ujian selepas setiap kumpulan.
3. **Semak enam babak Aisyah** selepas artikel berkaitan stabil. Padankan fakta dan pautan, jaga kesinambungan umur dan suara watak. Kekalkan jeda kerja foto.
4. **Serahkan untuk semakan manusia.** Senaraikan isu yang belum diputuskan mengikut artikel. Jangan terbitkan binaan yang masih mengandungi draf. Kelulusan klinikal, undang-undang dan penerbitan ialah keputusan berasingan.

## Pelan terdahulu IsteriSihat dan syarat siap

| Fasa | Hasil dan cara mengesahkan |
| --- | --- |
| 1. Asas | Selaraskan `README.md` dengan laluan, versi Node dan arahan sebenar. Pastikan binaan daripada versi Git yang dipilih mengekalkan pembetulan Teknik. |
| 2. Antara muka | Uji navigasi, Mod Diskret, Keluar dan pengesahan umur pada telefon dan desktop. Pastikan ilustrasi Teknik tidak terpotong apabila dipaparkan. |
| 3. Kandungan | Semak sumber, talian bantuan dan bahasa. Kesemua 14 artikel topik masih berstatus `draf`; hanya tandakan `disemak` selepas semakan klinikal sebenar dengan nama dan tarikh. |
| 4. Kisah Aisyah | Ikut pelan foto di bawah. Sasaran ialah 48 imej unik yang diluluskan, bukan sekadar 48 slot yang sepadan. |
| 5. Animasi | Bandingkan senarai lama dalam `README.md` dengan komponen aktif. Uji satu contoh yang diluluskan sebelum memperluasnya; kandungan mesti boleh dibaca tanpa gerakan. |
| 6. Jaminan kualiti | Uji binaan setiap perubahan yang bakal diterbitkan. Catat halaman, pelayar, saiz skrin dan keputusan; baiki kegagalan sebelum penerbitan. |
| 7. Penerbitan | Semak SEO tanpa membuka halaman `noindex`. Uji proses penerbitan dan pemulihan sebelum mengautomasikannya. Sahkan HTML dan aset melalui HTTPS selepas penerbitan. |

**Urutan kerja:** Simpan salinan versi langsung sebelum setiap penerbitan. Semakan antara muka dan kandungan boleh berjalan serentak. Dahulukan semakan fakta kesihatan dan nombor bantuan. Kelulusan foto tidak menghalang pembetulan lain. Setiap keluaran melalui fasa 6 dan 7 tanpa perlu menunggu semua foto atau animasi siap.

## Fasa 4 · Kisah Aisyah — Google Flow dan Playwright

**Status: 12/48 foto disimpan.** Matang: 8 diluluskan dan dipasang secara tempatan. Opah: 4 menunggu semakan. Enam kulit Astro dan 42 slot MDX sepadan dengan arahan. Babak Matang didahulukan untuk ujian. Potret rujukan usia 48 dan 68 tahun tidak termasuk dalam jumlah foto. [Arahan 48 bingkai](../src/assets/photography/BABAK.md) · [Senarai semak](todo.md)

### Hasil yang dikehendaki

Gantikan 6 foto muka babak dan 42 foto dalam cerita dengan 48 imej pegun AI yang unik. Kekalkan foto Prolog, rajah klinikal dan laluan laman. Enam potret rujukan, variasi dan percubaan semula tidak termasuk dalam 48 hasil akhir. Google Flow ialah penjana pilihan; Playwright mengendalikan pelayar dan ujian laman. Tiada integrasi API atau penjanaan semasa pembaca membuka laman.

### 1. Sebelum menjana

Selepas pengguna membenarkan sesi, buka pelayar yang kelihatan dengan profil berasingan di luar projek. Pengguna sendiri mengurus log masuk dan pengesahan. Jangan simpan kata laluan, kuki, jejak atau tangkap layar akaun dalam projek. Sahkan syarat penggunaan automasi, hak penerbitan, mod imej pegun, sokongan rujukan, nisbah, bilangan variasi, muat turun dan kos sebenar dalam akaun. Jika automasi tidak dibenarkan, serahkan interaksi Flow kepada pengguna dan gunakan Playwright untuk QA laman sahaja.

Jika arahan atau susunan foto berubah, ulang semakan tempatan tanpa Flow: padankan `01-cover` dengan kulit babak dan `02` hingga `08` dengan nama `src` setiap `StoryPhoto` mengikut turutan MDX. Pastikan 48 ID penuh unik. Gunakan pengecam peranan dan nama kawalan berdasarkan UI sebenar, bukan koordinat. Jangan tekan Jana semasa ujian ini. Hantar hanya arahan visual untuk satu bingkai dan aset rujukan rekaan yang diluluskan. Jangan muat naik bab MDX, gambar stok berwajah, data klinikal atau maklumat pembaca.

### 2. Ujian seni sebelum produksi penuh

Minta kelulusan had kredit untuk ujian kecil, termasuk rujukan dan variasi. Mulakan dengan Aisyah dewasa 48 tahun dan dua bingkai Babak 5: `matang/01-cover` (rasa panas dalam mesyuarat) dan `matang/05-phone` (perbualan dengan Mei Ling di kedai mamak). Bandingkan ekspresi, kesinambungan wajah, cahaya Malaysia dan ruang tajuk pada 375px serta 1440px. Jika lulus, kedua-dua bingkai dikira dalam 48, bukan dijana semula.

Tunjukkan kos sebenar dan minta kelulusan bajet seterusnya. Lengkapkan rujukan Aisyah pada usia 11, 15, 19, 32, 48 dan 68 tahun. Sesuaikan usia bagi adegan lain mengikut cerita. Semak watak berulang dan motif poket kuning. Guna hanya adegan harian berpakaian lengkap. Jika sesuatu adegan tidak sesuai atau disekat, hentikan dan bincangkan alternatif objek atau latar yang selamat. Jangan pintas sekatan.

### 3. Pengeluaran dan semakan

Proses satu babak pada satu masa, ikut susunan cerita. Untuk setiap ID, gabungkan arahan bersama, kesinambungan watak, komposisi slot dan baris adegan. Tunggu pengesahan hasil sebelum memuat turun fail asal ke ruang semakan di luar `src/` dan `public/`. Catat ID, versi arahan, rujukan, tetapan, kos jika tersedia, fail dan status (`belum`, `dihantar`, `disemak`, `lulus`, `dipasang`).

Jika sesi terputus, semak hasil yang telah dihantar sebelum menyambung. Jangan hantar semula secara automatik. Berhenti jika ada pengesahan akaun, skrin tidak dikenali, kos berubah atau had dicapai. Semak helaian lapan gambar setiap babak bersama pengguna sebelum pemasangan. Bandingkan khususnya `anak/02-bag` dan `opah/08-bag`.

### 4. Pemasangan Astro dan QA

Salin hanya hasil lulus ke `src/assets/photography/<babak>/<NN>-<slot>.<format>` dalam format imej sebenar. Jangan tindih asal yang dikongsi. Tukar import kulit di `src/pages/kisah/[babak].astro` dan tujuh import setiap MDX. Kekalkan `StoryPhoto.astro`, `alt=""` untuk kulit hiasan dan teks alternatif BM yang menggambarkan foto sebenar untuk imej bermakna. Kemas kini `SOURCES.md` dan paparkan pendedahan AI untuk babak yang sudah bertukar sahaja. Kekalkan tanda asal yang diwajibkan penyedia.

Jalankan `npm run build` dan ujian Playwright untuk keenam-enam babak. Semak setiap imej berjaya dinyahkod, fokus wajah dalam potongan telefon dan desktop, kebolehbacaan tajuk, navigasi, gerakan dikurangkan dan paparan Prolog yang tidak berubah. Jika gagal, pulihkan import asal bagi babak itu.
