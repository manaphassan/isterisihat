# Kisah Aisyah · produksi foto melalui Google Flow dan Playwright

**Status: perancangan sahaja.** Belum ada sesi Flow, automasi, penjanaan atau penggantian aset. [Arahan 48 bingkai](../src/assets/photography/BABAK.md) · [Senarai semak](todo.md)

## Hasil yang dikehendaki

Gantikan 6 foto muka babak dan 42 foto dalam cerita dengan 48 imej pegun AI yang unik. Kekalkan foto Prolog, rajah klinikal dan laluan laman. Enam potret rujukan, variasi dan percubaan semula tidak termasuk dalam 48 hasil akhir. Google Flow ialah penjana pilihan; Playwright mengendalikan pelayar dan ujian laman. Tiada integrasi API atau penjanaan semasa pembaca membuka laman.

## 1. Sebelum menjana

Selepas pengguna membenarkan sesi, buka pelayar yang kelihatan dengan profil berasingan di luar projek. Pengguna sendiri mengurus log masuk dan pengesahan. Jangan simpan kata laluan, kuki, jejak atau tangkap layar akaun dalam projek. Sahkan syarat penggunaan automasi, hak penerbitan, mod imej pegun, sokongan rujukan, nisbah, bilangan variasi, muat turun dan kos sebenar dalam akaun. Jika automasi tidak dibenarkan, serahkan interaksi Flow kepada pengguna dan gunakan Playwright untuk QA laman sahaja.

Uji pemetaan 48 ID secara tempatan dahulu. Gunakan pengecam peranan dan nama kawalan berdasarkan UI sebenar, bukan koordinat. Jangan tekan Jana semasa ujian ini. Hantar hanya arahan visual untuk satu bingkai dan aset rujukan rekaan yang diluluskan. Jangan muat naik bab MDX, gambar stok berwajah, data klinikal atau maklumat pembaca.

## 2. Ujian seni sebelum produksi penuh

Minta kelulusan had kredit untuk ujian kecil, termasuk rujukan dan variasi. Mulakan dengan Aisyah dewasa 48 tahun dan dua bingkai Babak 5: `matang/01-cover` (rasa panas dalam mesyuarat) dan `matang/05-phone` (perbualan dengan Mei Ling di kedai mamak). Bandingkan ekspresi, kesinambungan wajah, cahaya Malaysia dan ruang tajuk pada 375px serta 1440px. Jika lulus, kedua-dua bingkai dikira dalam 48, bukan dijana semula.

Tunjukkan kos sebenar dan minta kelulusan bajet seterusnya. Lengkapkan rujukan Aisyah pada usia 11, 15, 19, 32, 48 dan 68 tahun. Sesuaikan usia bagi adegan lain mengikut cerita. Semak watak berulang dan motif poket kuning. Guna hanya adegan harian berpakaian lengkap. Jika sesuatu adegan tidak sesuai atau disekat, hentikan dan bincangkan alternatif objek atau latar yang selamat. Jangan pintas sekatan.

## 3. Pengeluaran dan semakan

Proses satu babak pada satu masa, ikut susunan cerita. Untuk setiap ID, gabungkan arahan bersama, kesinambungan watak, komposisi slot dan baris adegan. Tunggu pengesahan hasil sebelum memuat turun fail asal ke ruang semakan di luar `src/` dan `public/`. Catat ID, versi arahan, rujukan, tetapan, kos jika tersedia, fail dan status (`belum`, `dihantar`, `disemak`, `lulus`, `dipasang`).

Jika sesi terputus, semak hasil yang telah dihantar sebelum menyambung. Jangan hantar semula secara automatik. Berhenti jika ada pengesahan akaun, skrin tidak dikenali, kos berubah atau had dicapai. Semak helaian lapan gambar setiap babak bersama pengguna sebelum pemasangan. Bandingkan khususnya `anak/02-bag` dan `opah/08-bag`.

## 4. Pemasangan Astro dan QA

Salin hanya hasil lulus ke `src/assets/photography/<babak>/<NN>-<slot>.<format>` dalam format imej sebenar. Jangan tindih asal yang dikongsi. Tukar import kulit di `src/pages/kisah/[babak].astro` dan tujuh import setiap MDX. Kekalkan `StoryPhoto.astro`, `alt=""` untuk kulit hiasan dan teks alternatif BM yang menggambarkan foto sebenar untuk imej bermakna. Kemas kini `SOURCES.md` dan paparkan pendedahan AI untuk babak yang sudah bertukar sahaja. Kekalkan tanda asal yang diwajibkan penyedia.

Jalankan `npm run build` dan ujian Playwright untuk keenam-enam babak. Semak setiap imej berjaya dinyahkod, fokus wajah dalam potongan telefon dan desktop, kebolehbacaan tajuk, navigasi, gerakan dikurangkan dan paparan Prolog yang tidak berubah. Jika gagal, pulihkan import asal bagi babak itu.
