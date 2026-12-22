# Semakan editorial IsteriSihat · 22 Disember 2026

**Keputusan: semua 14 artikel kekal sebagai draf.** Semakan bahasa, kandungan dan pautan ini bukan kelulusan doktor. Tiada nama penyemak, tarikh kelulusan atau status pengesahan sumber baharu direka. Binaan tempatan mengandungi draf. Jangan terbitkan keseluruhan `dist/`.

## Pembetulan dan asas keputusan

| Kumpulan | Artikel | Dapatan dan keputusan |
| --- | --- | --- |
| A | `orgasme` | Dalam [kajian Muehlenhard dan Shippee](https://pubmed.ncbi.nlm.nih.gov/19707929/), 50% daripada 101 pelajar wanita melaporkan pernah berpura-pura mencapai orgasme. Angka 67% hanya untuk subkumpulan yang pernah melakukan hubungan seks melalui faraj. Bezakan tinjauan AS terhadap 52,588 orang dewasa (bulan sebelumnya) daripada tinjauan 1,055 wanita. Kajian Salama hanya melibatkan tujuh wanita terpilih. |
| A | `kehamilan` | Gugurkan angka 20% bagi kaedah tarik keluar daripada teks dan jadual. [CDC](https://www.cdc.gov/contraception/about/index.html) tidak menyenaraikannya. Jangan campurkan anggaran lama 22% dengan jadual penggunaan biasa tahun pertama. Bezakan tempoh subur anggaran daripada kaedah mencegah kehamilan. Perjelas tempoh kontrasepsi kecemasan, asid folik, tanda amaran dan kemungkinan hamil sebelum haid kembali selepas bersalin. |
| B | `persetujuan` | Dahulukan keselamatan, OSCC dan rawatan sensitif masa. Hadkan angka 70% kepada 298 wanita dalam kajian klinik selepas serangan. Asingkan pendidikan persetujuan daripada tafsiran undang-undang. |
| B | `sunat-perempuan` | Bezakan 75 daripada 366 doktor yang menjawab tinjauan daripada kajian kualitatif 17 wanita. Jangan gunakan angka ini sebagai kadar kebangsaan. Asingkan pandangan peserta daripada fatwa dan panduan kesihatan. |
| B | `dara` | Terangkan had pemeriksaan selaput dara, konteks kajian klinikal 36 peserta dan pilihan perlindungan jika dipaksa menjalani pemeriksaan. |
| C | `sakit-semasa-seks` | Nyatakan tempoh sepanjang hayat bagi anggaran hampir tiga daripada empat wanita. Jangan membuat diagnosis daripada lokasi sakit sahaja. |
| C | `haid` | Bezakan tiga haid berturut-turut yang terlepas daripada tiga bulan kalendar. Terangkan tindakan jika ada kemungkinan hamil, pendarahan luar biasa atau sakit teruk. |
| C | `keputihan` | Bezakan perubahan biasa daripada gejala yang memerlukan penilaian. Elakkan diagnosis sendiri berdasarkan warna atau bau. |
| D | `seks-oral` | Bezakan risiko HIV daripada jangkitan lain dan jelaskan bila calitan tekak mungkin diperlukan. Buang kesimpulan tentang kepuasan kedua-dua pasangan. Laporan kes embolisme tidak mengukur kadar kejadian. |
| D | `mainan` | Hadkan angka 52.5% kepada sampel kajian AS. Selaraskan kebersihan, persetujuan dan amaran kecederaan dengan Bab 23 SuamiSihat. |
| D | `posisi` | Gantikan penarafan dengan panduan keselesaan dan tindakan jika sakit. Tinjauan pengalaman 3,017 wanita bukan penilaian keselamatan semasa hamil. |
| E | `apa-itu-seks` | Bezakan kasih sayang, sentuhan dan aktiviti seksual. Jelaskan hak mengubah keputusan. |
| E | `seks-dan-wanita` | Bezakan vulva dan faraj serta keinginan, rangsangan fizikal dan persetujuan. Elakkan generalisasi tentang pengalaman wanita. |
| E | `masturbasi` | Utamakan pilihan peribadi dan batas pasangan. Bezakan perkaitan dalam kajian daripada sebab dan akibat. |

## Bukti dan batas semakan

- [Pustaka rujukan](../src/data/rujukan.json): 61 rekod unik dipetik oleh 14 artikel, semuanya mempunyai URL. Empat sudah bertanda `disahkan: true` sebelum semakan ini, 57 masih belum disahkan. Sebahagian semakan kajian hanya berdasarkan abstrak.
- Pemeriksaan URL automatik: 32 respons HTTP 200, enam HTTP 203 dan 23 HTTP 403. Sekurang-kurangnya dua respons 200 memaparkan semakan pelayar. Kod respons tidak membuktikan kesahihan dakwaan atau pautan mati. Semak bahan asal secara manual.
- Binaan tempatan: 93 halaman. Lima ujian regresi lulus termasuk kesepadanan indeks, rujukan bernombor, label draf dan lima dialog umur. Ujian selepas kumpulan A diikuti ujian gabungan A–E.
- Playwright: 14 artikel pada 320, 375, 768 dan 1440px dalam Chromium, Firefox dan WebKit, dengan dan tanpa JavaScript. Tiada limpahan halaman dikesan. Petikan pertama dan pautan Bantuan boleh diaktifkan dengan papan kekunci. Permintaan luar disekat dan tiada panggilan telefon dibuat.
- axe-core: 28 imbasan Chromium pada 375 dan 1440px selepas pengesahan umur jika berkenaan, tanpa pelanggaran automatik yang dilaporkan. Semakan pembaca skrin dan zum sebenar 200% belum dibuat.

## Sebelum penerbitan

1. Minta doktor menyemak setiap artikel, khususnya ambang kecemasan, kehamilan, ubat, akses kepada kontrasepsi dan amalan klinikal di Malaysia. Semak semula dengan panduan KKM.
2. Sahkan laluan OSCC, perlindungan kanak-kanak, bantuan selepas serangan dan kenyataan undang-undang atau agama dengan pihak yang berkelayakan. Jangan pulihkan petikan undang-undang atau fatwa tanpa teks asal dan konteks semasa.
3. Uji pembaca skrin dan zum pelayar. Bezakan kelulusan editorial, klinikal dan penerbitan. Dialog umur serta `noindex` pada lima topik dewasa tidak menyekat akses kepada HTML.
4. Semak enam babak Aisyah terhadap artikel ini mengikut [senarai semak](todo.md). Kerja foto masih dijeda.
