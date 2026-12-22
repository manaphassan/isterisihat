# SuamiSihat V1 — support (cadangan)

## Objektif
Pembaca di Malaysia boleh mendapatkan bantuan terus dari mana-mana halaman, tanpa menceritakan pengalaman, mengisi borang atau membaca kisah terlebih dahulu.

## Teknologi dan arahan selepas projek disediakan
Astro 7 statik, Node 22.23.5 dan npm. `npm install` untuk pemasangan awal, `npm run dev` untuk pembangunan, `npm run build` untuk pengesahan, `npm run preview` untuk semakan binaan.

## Struktur dan gaya
`src/pages/bantuan.astro` memaparkan panduan. `src/components/site/SiteHeader.astro` menyediakan pautan kekal seperti `<a href="/bantuan/">Dapatkan bantuan</a>`. `src/data/bantuan.json` menyimpan saluran, bidang bantuan, nombor, sumber rasmi dan tarikh pengesahan. Gunakan bahasa langsung, tanpa menyalahkan mangsa: “Saya percaya awak. Apa yang berlaku bukan salah awak.”

## Keperluan dan ujian penerimaan
- Satu tindakan dari halaman utama dan setiap bab, termasuk pada lebar 320px, papan kekunci sahaja dan JavaScript dimatikan. Bantuan tidak disekat amaran umur.
- Paparkan bahaya segera dan rawatan kecemasan dahulu. Bezakan bantuan selepas serangan, pengalaman lampau, perlindungan kanak-kanak, membantu rakan dan pencegahan pelakuan berbahaya. Jangan jadikan laporan polis syarat untuk mengarahkan pembaca mendapatkan bantuan perubatan segera.
- Semak 999, Talian Kasih, OSCC dan maklumat rawatan sensitif masa termasuk PEP dengan sumber rasmi sebelum penerbitan. Uji nilai pautan telefon tanpa membuat panggilan sebenar. Jangan reka nombor, waktu operasi atau jaminan kerahsiaan.
- Sediakan pautan keluar ke laman neutral, tanpa menghantar URL asal. Jelaskan bahawa sejarah pelayar tidak dipadam. Uji dengan dan tanpa skrip; jangan paparkan butang yang tidak berfungsi.
- Uji binaan dan semak semua pautan dalaman serta fokus papan kekunci. Semak tiada borang, penjejak, simpanan sensitif atau permintaan pihak ketiga semasa membuka halaman.

## Batas
Sentiasa sahkan butiran klinikal dan undang-undang Malaysia sebelum siaran. Minta kelulusan sebelum menambah khidmat pihak ketiga. Jangan kutip data mangsa atau menjanjikan keselamatan mutlak. Saringan gejala interaktif bukan sebahagian modul ini.
