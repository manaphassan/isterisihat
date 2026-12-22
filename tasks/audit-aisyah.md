# Kisah Aisyah dan keselarasan dua panduan · 22 Disember 2026

Semakan ini melengkapkan [audit IsteriSihat](audit-isteri.md) dan [audit SuamiSihat](audit-suami.md). Enam babak kekal sebagai cerita rekaan dan draf yang belum disemak doktor. Tiada foto dijana, diganti atau diluluskan dalam semakan ini.

## Jalan cerita

| Babak | Perkara yang diselaraskan |
| --- | --- |
| [Anak](../src/content/anak.mdx) | Aisyah berumur 11 tahun. Farah mendapatkan bantuan Kak Ina di sekolah. Mak Rohani menjawab soalan tentang haid di dapur sebelum menjahit poket kedua. Petikan dalam artikel haid kini sepadan. |
| [Remaja](../src/content/remaja.mdx) | Pada usia 15 tahun, soalan tentang basikal merah mendapat jawapan daripada Kak Ina. Poket bunga kuning menghubungkan cerita asrama dengan sekolah rendah. Pautan ke panduan keputihan, dara dan persetujuan tersedia tanpa menghala ke topik dewasa. |
| [Dewasa muda](../src/content/dewasa-muda.mdx) | Aisyah menemani Mei Ling pada usia 19 tahun dan berkahwin dengan Amir pada usia 26 tahun. Bezakan lawatan susulan daripada tarikh sembuh. Kekalkan pilihan untuk melangkau kisah serangan seksual dan pautan Bantuan. |
| [Ibu](../src/content/ibu.mdx) | Kehamilan pada usia 32 tahun. Mak menggunakan baki kain asal untuk poket sarung buku pink. Semak peranan Amir, penyusuan, tanda bahaya semasa hamil dan selepas bersalin, persetujuan serta kontrasepsi. |
| [Matang](../src/content/matang.mdx) | Pada usia 48 tahun, Hana di Tingkatan Empat. Pada hari lahir Aisyah yang ke-52, Hana menghadiahkan kipas dengan sarung daripada kain baharu Jalan TAR. Bezakan perimenopaus, menopaus dan gejala yang memerlukan pemeriksaan. |
| [Opah](../src/content/opah.mdx) | Pada usia 68 tahun, Aisyah menjawab soalan Iman yang berumur 11 tahun. Baki kain sarung kipas digunakan untuk beg Iman. Cerita kembali kepada Farah, Kak Ina dan pilihan anak untuk bertanya secara peribadi. |

## Semakan silang

| Perkara | Dapatan dan tindakan |
| --- | --- |
| Perlindungan | Bezakan laporan kepada polis daripada permintaan bantuan melalui Talian Kasih pada halaman Bantuan dan Bab 34 serta 59. Bab 31–33 turut menyatakan pilihan bertanya tentang OSCC di hospital kerajaan tanpa melambatkan rawatan kecemasan. |
| Pendarahan dan sakit | Selaraskan Bab 23 dengan Bab 22 dan artikel `mainan` tentang pendarahan yang tidak berhenti. Perjelas gejala kecemasan yang tidak semestinya disertai sakit pelvis dalam `keputihan` dan `sakit-semasa-seks`. |
| Kehamilan dan pemulihan | Selaraskan `kehamilan` dan `keputihan` dengan Ibu dan Bab 45 serta 53. Bezakan perubahan biasa daripada pendarahan semasa hamil dan lelehan berbau busuk selepas bersalin. |
| Kitaran dan menopaus | Makmal Anatomi kini menerangkan tempoh subur contoh jika ovulasi berlaku pada hari ke-14. Rajah bukan alat meramal hari selamat. Perjelas batas kaedah mengira 12 bulan tanpa haid bagi pengguna kontraseptif hormon. |
| Teknik dan Posisi | Data kad tidak menyertakan sumber bagi setiap skor. Pernah mencuba sesuatu tidak sama dengan menyukainya. Hentikan paparan peratus keutamaan dan kepuasan tanpa bukti. Kekalkan 36 kad Teknik, 24 kad Posisi dan ilustrasi. Buang dakwaan tempoh wajib, kedudukan terbaik dan sasaran anatomi yang pasti. |
| Privasi | Perjelas bahawa pengesahan umur menggunakan JavaScript. Dialog itu bukan kawalan akses. Kandungan draf masih ada dalam HTML statik. |

## Pengesahan tempatan

- `npm run build` menghasilkan 93 halaman. Tujuh ujian `node --test tests/kitasihat.test.mjs` lulus. Ujian baharu menyemak urutan enam babak, penanda semasa, pautan kembali, sasaran langkau, bilangan kad dan ketiadaan meter lama.
- Tiga ujian `tests/navigation.cjs` lulus. Semakan Playwright tempatan meliputi enam babak, 14 artikel IsteriSihat, enam bab SuamiSihat yang berubah (23, 31–34, 59) serta `/isteri/`, `/anatomi/`, `/bantuan/`, `/teknik/` dan `/posisi/`. Empat lebar (320, 375, 768, 1440px), tiga pelayar, dengan dan tanpa JavaScript. Permintaan luar disekat. Semua 48 paparan imej cerita dimuatkan, termasuk foto sedia ada. Ini bukan kelulusan 48 foto baharu.
- Bacaan awal sebelum saiz paparan stabil melaporkan limpahan sementara. Ujian imej awal tanpa skrip tamat masa. Semakan semula pada lebar tetap dan ujian berulang selepas saiz paparan stabil lulus. Sebanyak 62 imbasan axe dalam Chromium pada 375 dan 1440px tidak melaporkan pelanggaran automatik.
- Daripada 25 URL luar dalam enam babak, 19 memberi respons HTTP 200 dan enam pautan WHO memberi HTTP 403 kepada permintaan automatik. Respons ini tidak menentukan kesahihan sumber. Dua panduan berkongsi 29 ID petikan; padanan ID bukan pengesahan klinikal.

## Masih perlu disemak

1. Semak panduan kecemasan, kehamilan, penyusuan dan menopaus dengan doktor. Sahkan laluan OSCC serta kewajipan pelaporan dengan pihak Malaysia yang berkelayakan. Rujuk senarai tertunggak dalam kedua-dua audit.
2. Sahkan pautan WHO secara manual. Sebelum memaparkan semula `stat` atau `satisfaction` dalam data JSON, catat sumber asal, populasi, soalan dan ukuran bagi setiap angka. Jangan gunakan skor lama untuk menyusun kedudukan.
3. Uji pembaca skrin, zum sebenar 200%, fon luar dan peranti sentuh. Kekalkan draf di luar penerbitan awam. Kerja foto kekal dijeda sehingga diluluskan secara berasingan.
