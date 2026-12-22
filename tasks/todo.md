# KitaSihat · Senarai semak pembangunan

[Pelan](plan.md) · [Arahan bingkai](../src/assets/photography/BABAK.md)

## KitaSihat · 22 Disember 2026 · tempatan
- [x] Fasa 1: dua pilihan, ilustrasi asal, menu tanpa skrip, Mod Diskret, Keluar dan Bantuan. 31 halaman dibina.
- [x] Fasa 2a: prolog, indeks 12 bahagian / 60 tajuk, draf lengkap 01 dan 17 dengan rujukan, atlas draf 15 struktur. 35 halaman dibina.
- [x] Uji Chromium dan Firefox 320–1440px, fokus dialog, pautan dalaman dan axe pada halaman utama, bantuan, indeks, dua bab dan atlas.
- [ ] Semak dengan pembaca skrin dan zum 200% sebenar; semak OSCC dengan KKM, undang-undang dan rujukan klinikal sebelum terbit.
- [ ] Semakan anatomi oleh penyemak klinikal sebenar. Kekalkan semua bahan baharu sebagai draf.
- [x] Fasa 2b: Bab 02–05 ditulis sebagai draf. Bahagian I lengkap, 6/60 bab tersedia termasuk Bab 17. Binaan 39 halaman dan 4 ujian regresi lulus.
- [x] Fasa 2c: Bab 06–10 lengkap sebagai draf, 11/60 bab tersedia. Binaan 44 halaman dan 4 ujian regresi lulus. Bab baharu diuji pada 320–1440px dalam Chromium dan Firefox dengan dan tanpa JavaScript; semakan axe dalam Chromium lulus. Semakan doktor masih diperlukan.
- [x] Fasa 2d: Bab 11–15, Amir dan Sara. 16/60 draf tersedia. Binaan 49 halaman dan 4 ujian regresi lulus. Semakan klinikal masih diperlukan.
- [x] Fasa 2e: Bahagian IV lengkap sebagai draf. Bab 16 dan 18–20 tentang kepuasan, keselesaan dan keintiman. Bab 17 dan pautan prolog dikekalkan. 20/60 draf tersedia, belum disemak doktor.
- [x] Fasa 2f: Bahagian V (Bab 21–25) lengkap sebagai draf. 25/60 draf tersedia. Semakan klinikal masih diperlukan.
- [ ] Sahkan panduan PEP, PrEP, ujian STI dan laluan rawatan kecemasan dengan sumber KKM sebelum penerbitan Bahagian V.
- [x] Fasa 2g: Bahagian VI–XII (Bab 26–60) lengkap sebagai draf mengikut [indeks](../spec/kandungan.md). Semua 60 bab tersedia untuk semakan, bukan untuk penerbitan.
- [x] [Semakan editorial 60 bab](audit-suami.md): bahasa, kesinambungan cerita, semakan sumber terpilih dan ujian pembaca. Semua bab masih draf.
- [ ] Semak Bab 26–35 dan 59 bersama pakar perlindungan dan penasihat undang-undang Malaysia, khususnya Akta 792, pelaporan, OSCC dan bantuan kecemasan. Dapatkan pautan rasmi teks Akta 792 yang terkini untuk Bab 29.
- [ ] Sahkan sumber setiap bab dan dapatkan semakan klinikal sebenar, termasuk ubat, kesuburan, kehamilan, gejala kecemasan dan saringan. Kekalkan label draf dan `noindex` sehingga diluluskan.
- [x] Carian tempatan `/carian/` merentas 60 bab, 14 artikel dan enam babak. Tapis mengikut panduan, papar pautan Bantuan dan sediakan senarai tanpa skrip. Uji tanpa penghantaran atau simpanan kata carian.
- [x] Semak kelulusan semua halaman binaan sebelum kedua-dua mod `deploy.sh` mencapai `rsync`. Kekalkan pratonton draf tempatan.
- [x] Glosari Kesihatan `/glosari/`: 100 istilah draf, 10 kategori, padanan bahasa Inggeris, alias, bacaan berkaitan dan sumber. Carian bersama memuatkan 80 bacaan dan 100 istilah.
- [ ] Semak definisi, padanan bahasa dan 68 sumber glosari bersama penyemak klinikal sebelum penerbitan.
- [ ] Aku Normal Ke?, Mitos atau Fakta, perspektif berpasangan, pilihan bacaan dan Ruang Selamat.

## 1. Asas dan Git
- [x] 17 Dis 2026: `npm run build` menghasilkan 29 halaman. Laman diterbitkan di `/volume1/web/isterisihat` pada SSNAS.
- [x] Pembetulan Teknik dihantar ke `origin/main` (`bab6c20`). `npm ci` dan binaan melalui `npm run deploy` lulus (29 halaman).
- [x] `README.md` dikemas kini: Node, laluan, MDX, pratonton dan penerbitan.
- [ ] Uji `npm run preview` secara berasingan sebelum keluaran berikutnya.

## 2. Antara muka
- [x] Audit Chromium tempatan (17 Dis 2026): 29 halaman × 9 lebar skrin, 260/261 tanpa limpahan. 145 destinasi dalaman dan 326 fail imej tempatan lulus. Fon luaran tidak dimuatkan.
- [x] Betulkan `/dewasa/topik/posisi/`: pada 375px, lebar dokumen 547px. Uji sebelum dan selepas pengesahan umur.
- [x] Tab dan Shift+Tab kekal dalam dialog umur. Pautan di belakang dialog tidak menerima fokus sebelum pengesahan.
- [x] Menu mudah alih: selepas Enter, Tab mesti mencapai pautan menu; Escape mesti menutup menu dan mengembalikan fokus.
- [x] `/posisi/` dan `/dewasa/topik/posisi/` menggunakan dialog umur yang sama. Tab Teknik menyokong anak panah kiri dan kanan, Home dan End.
- [x] Teknik: kedua-dua kepala dan tangan berada dalam bingkai pada 861, 1024 dan 1440px. Ilustrasi tersembunyi pada 375 dan 860px. HTML dan CSS langsung sepadan dengan binaan.
- [x] Uji menu, tab Teknik, Mod Diskret, Keluar dan Bantuan pada telefon dan desktop. Semak juga akses ke Bantuan tanpa JavaScript.
- [x] Uji sesi baharu, kembali ke topik umum, pengesahan umur dan pengosongan pengesahan selepas Keluar.
- [x] 22 Dis 2026: 49 halaman diuji dalam Chromium, Firefox dan WebKit pada 320, 375, 860, 861 dan 1440px tanpa limpahan halaman selepas paparan stabil. Fon luaran disekat. Tiada pelanggaran automatik dikesan oleh axe-core 4.12.1 dalam Chromium pada 375 dan 1440px (WCAG A/AA hingga 2.2). Semakan manual masih diperlukan.

Untuk mengulang ujian navigasi selepas `npm run build` (Git Bash, dari direktori projek):

```sh
npm install --prefix .shots/qa-tools --no-save playwright@1.65.2
node .shots/qa-tools/node_modules/playwright/cli.js install chromium firefox webkit
NODE_PATH=.shots/qa-tools/node_modules node --test --test-concurrency=1 tests/navigation.cjs tests/illustrations.cjs
```

## 3. Kandungan dan semakan klinikal
- [x] 17 Dis 2026: nombor sepadan dengan sumber [999](https://www.malaysia.gov.my/en/topics/mers-999-emergency-line), [Talian Kasih](https://www.malaysia.gov.my/en/personas/women/housewife/talian-kasih-15999), [WAO dan TINA](https://wao.org.my/getting-help-for-domestic-violence/) dan [Befrienders KL](https://www.befrienders.org.my/centre-in-malaysia). Tiada panggilan dibuat.
- [ ] Bezakan WAO (9 pagi–5 petang) dan TINA (SMS/WhatsApp 24 jam, bukan panggilan yang disahkan). Sahkan waktu 999 sebelum menukar `TALIAN_DISAHKAN`.
- [x] `orgasme.mdx`: [kajian asal](https://pubmed.ncbi.nlm.nih.gov/19707929/) melaporkan 50% daripada semua peserta wanita; 67% hanya bagi subkumpulan yang pernah melakukan hubungan seks faraj.
- [x] `kehamilan.mdx`: gugurkan kadar 20% kaedah tarik keluar yang tidak disokong sumber jadual. [CDC semasa](https://www.cdc.gov/contraception/about/) tidak menyenaraikannya; [jadual lama](https://www.cdc.gov/mmwr/preview/mmwrhtml/rr6304a5.htm) menyatakan 22%.
- [x] Perincikan batas sampel [17 wanita](https://pubmed.ncbi.nlm.nih.gov/38739475/), dakwaan kepuasan [kedua-dua pasangan](https://pubmed.ncbi.nlm.nih.gov/28213723/), [tiga haid berturut-turut](https://www.nhs.uk/conditions/periods/) dan [hampir 3/4](https://www.acog.org/womens-health/faqs/when-sex-is-painful).
- [x] Betulkan inisial [Fu TJ](https://pubmed.ncbi.nlm.nih.gov/28678639/) dan tambah DOI pada rekod `herbenick2018`.
- [ ] Semak sumber tempatan OSCC dan [PEP](https://www.cdc.gov/hiv/prevention/pep.html), sahkan teks undang-undang, rekod penguatkuasaan dan fatwa asal.
- [ ] Sahkan nombor dan waktu operasi dalam `src/data/bantuan.ts` dengan sumber rasmi. Catat sumber dan tarikh semakan.
- [x] [Semakan editorial 14 artikel IsteriSihat](audit-isteri.md): semak dakwaan terpilih, petikan, pautan dan istilah BM. Semua artikel kekal draf.
- [ ] Semak sumber asal yang tidak dapat disahkan melalui ujian URL automatik dan rekod keputusan bagi setiap dakwaan.
- [ ] Dapatkan semakan doktor bagi setiap artikel. Pastikan `ReviewBadge.astro` memaparkan status, nama dan tarikh yang tepat; kekalkan label draf sementara menunggu.

### Urutan semakan IsteriSihat

- [x] A. Semak `orgasme` dan `kehamilan` dahulu. Rekod sumber, batas sampel, tempoh dan sebab setiap pembetulan. Semak hasil dua artikel ini sebelum meneruskan.
- [x] B. Perlindungan: `persetujuan`, `sunat-perempuan`, `dara`. Semak laluan bantuan di Malaysia dan asingkan kenyataan perubatan, undang-undang serta agama.
- [x] C. Gejala: `sakit-semasa-seks`, `haid`, `keputihan`. Bezakan bila perlu ke klinik dan bila perlu rawatan segera.
- [x] D. Pencegahan: `seks-oral`, `mainan`, `posisi`. Padankan nasihat dengan Bab 19 dan 21–23 SuamiSihat.
- [x] E. Pendidikan asas: `apa-itu-seks`, `seks-dan-wanita`, `masturbasi`. Semak istilah, nada dan pengulangan.
- [x] `npm run build` dan `node --test tests/kitasihat.test.mjs` lulus selepas A dan selepas gabungan A–E. Semakan 14 artikel meliputi petikan, label draf, Bantuan, paparan telefon dan papan kekunci dalam tiga pelayar dengan dan tanpa JavaScript.
- [x] [Semakan enam babak Aisyah](audit-aisyah.md): `anak`, `remaja`, `dewasa-muda`, kemudian `ibu`, `matang`, `opah`. Semak kesinambungan, pautan dan 48 paparan imej sedia ada tanpa menjana foto.
- [x] Semakan silang IsteriSihat dan SuamiSihat: panduan keselamatan, bantuan, kesihatan reproduktif dan dakwaan pada kad ilustrasi. Binaan 93 halaman dan tujuh ujian regresi lulus.
- [ ] Sahkan enam pautan WHO yang disekat semasa ujian automatik. Sahkan sumber setiap skor Teknik dan Posisi sebelum mempertimbangkan paparan semula.
- [ ] Uji artikel dengan pembaca skrin dan zum sebenar 200%. Serahkan senarai isu klinikal dan undang-undang yang belum selesai kepada penyemak.

## 4. Kisah Aisyah (dijeda) · 12/48 disimpan, 8/48 diluluskan dan dipasang secara tempatan

Nombor 1–12 di bawah khusus untuk kerja foto.

### Persediaan
- [ ] 1. Sahkan kebenaran pengguna, akses Flow, syarat automasi dan mod imej pegun. Catat kos dan batasan tanpa maklumat akaun.
- [x] 2. Semakan tempatan tanpa Flow (17 Dis 2026): 48 ID unik sepadan dengan 6 kulit Astro dan 42 slot MDX mengikut turutan. Tidak bergantung pada langkah 1.
- [ ] Semakan: pengguna meluluskan had kredit ujian, termasuk potret dan variasi.

### Ujian kecil
- [x] 3. Potret usia 48 tahun dan dua foto ujian Babak 5 diluluskan. Potongan 375px dan 1440px diuji. Flow Nano Banana 3 memaparkan 0 kredit untuk setiap penjanaan langsung; baki akaun tidak diaudit.
- [ ] Semakan: luluskan gaya, wajah, dua hasil ujian dan bajet produksi sebelum meneruskan.
- [ ] 4. Lengkapkan helaian rujukan enam usia. Bandingkan ciri wajah, pakaian dan motif kain sebelum memulakan babak.

### Produksi selepas langkah foto 4
Setiap baris memerlukan lapan fail unik yang disemak pengguna. Pasang satu babak dahulu, kemas kini alt BM dan sumber, kemudian uji halaman sebelum meneruskan.

- [ ] 5. Anak · 0/8. Simpan rujukan komposisi poket untuk Babak 6.
- [ ] 6. Remaja · 0/8. Semak pakaian sekolah, Farah dan basikal merah.
- [ ] Semakan: uji potongan telefon, paparan desktop dan kesinambungan dua babak awal.
- [ ] 7. Dewasa muda · 0/8. Semak perubahan usia Aisyah, Mei Ling dan Amir.
- [ ] 8. Ibu · 0/8. Semak buku pink, dapur dan kesinambungan keluarga.
- [ ] Semakan: sahkan kos terkumpul dan baki yang dibenarkan.
- [x] 9. Matang · 8/8 diluluskan dan dipasang secara tempatan. Flow Nano Banana 3, x1, 0 kredit dipaparkan setiap kali. Binaan lulus; Chromium 375px dan 1440px: 8 imej dimuatkan, label AI dipaparkan, tiada limpahan.
- [ ] 10. Opah · 4/8 disimpan dalam `.shots/opah/` (01-cover, 03-notes, 04-clinic, 05-kitchen) bersama potret rujukan 68 tahun. Nano Banana 3, x1, 0 kredit dipaparkan. Belum dipasang.
  - 02-sea: percubaan Nano Banana 2.1 gagal. 06-scissors: dihantar kepada 2.1, tiada pengesahan selepas 300 saat. Kedua-duanya memaparkan 0 kredit. Semak hasil dalam Flow sebelum sebarang percubaan semula.
  - 07-cloth dan 08-bag belum dicuba dengan 2.1. Bandingkan penutup dengan adegan poket pertama.

### Sebelum penerbitan foto
- [ ] 11. Selepas 5–10: sahkan 48/48 hasil lulus, `SOURCES.md`, pendedahan AI dan tiada stok dalam enam babak. Prolog dan rajah klinikal kekal.
- [ ] 12. `npm run build` dan Playwright lulus: semua imej dimuatkan, tiada limpahan pada 375px dan 1440px, semua pautan babak berfungsi. Semak tangkap layar bersama pengguna.

## 5. Animasi
- [x] Kawalan Main, Jeda dan Ulang untuk ilustrasi utama Teknik, 36 kad Teknik dan 24 kad Posisi. Jeda di luar paparan dan mulakan dalam keadaan pegun jika gerakan dikurangkan.
- [x] Interaksi ilustrasi langit di halaman utama, telefon dan empat ikon penerangan di IsteriSihat, peta sakit, rajah jenis FGM serta atlas kedua-dua panduan. Gunakan peralihan pendek untuk pilihan, bukan gerakan anatomi berulang.
- [ ] Semak kebolehgunaan pada peranti sentuh sebenar, pembaca skrin dan zum 200%. Kerja foto Aisyah masih dijeda.

## 6. Jaminan kualiti setiap keluaran
- [ ] Jalankan `npm run build`. Uji pautan dalaman dan imej pada binaan `dist/` dengan Playwright pada 375 dan 1440px. Sertakan 860 dan 861px untuk perubahan Teknik.
- [ ] Uji halaman terjejas dalam Chromium, Firefox dan WebKit. Semak papan kekunci, fokus, kontras dan gerakan dikurangkan mengikut WCAG 2.2 AA.
- [ ] Bandingkan LCP, CLS dan saiz muat turun sebelum dan selepas perubahan dalam keadaan sama. Rekod dan siasat kemerosotan sebelum kelulusan.

## 7. SEO, penerbitan dan pemantauan
- [ ] Semak tajuk, penerangan, URL kanonik dan peta laman pada HTML binaan. Kekalkan `noindex` pada halaman yang ditetapkan dan kecualikannya daripada peta laman.
- [x] `npm run deploy` menguji `rsync --dry-run` ke `/volume1/web/isterisihat`. Ujian simulasi mengesahkan urutan aset sebelum HTML dan penolakan argumen tidak sah.
- [ ] Selepas fasa 6, semak senarai fail, simpan salinan versi lama dan uji pemulihan di lokasi berasingan sebelum `npm run deploy -- --apply`.
- [ ] Selepas kelulusan penerbitan, pindahkan aset dahulu, kemudian HTML. Bandingkan halaman dan aset terjejas di `https://isteri.suamisihat.myds.me/` dengan binaan; pulihkan versi lama jika gagal.
- [ ] Tetapkan pemantauan HTTPS dan tamat tempoh sijil tanpa merekod aktiviti pembaca. Uji penghantaran amaran kepada penerima yang diluluskan.
