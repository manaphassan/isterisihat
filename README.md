# KitaSihat

[Live site](https://isteri.suamisihat.myds.me/) · [Development plan](tasks/plan.md) · [Checklist](tasks/todo.md)

Satu projek Astro 7, dua panduan kesihatan intim dalam Bahasa Melayu Malaysia dan satu binaan statik. `/` ialah halaman pilihan KitaSihat. `/isteri/` mengekalkan prolog Aisyah serta laluan lama. `/suami/` bermula dengan Farid dan Nadia. `/bantuan/` boleh dicapai tanpa log masuk, borang atau JavaScript. Pengesahan umur dalam pelayar bukan kawalan akses.

## SuamiSihat · draf tempatan

- [Indeks editorial](spec/kandungan.md) ialah sumber nombor dan tajuk 12 bahagian × 5 bab. `/suami/topik/` hanya memautkan bab yang tersedia. 16 draf tersedia: Bahagian I (Bab 01–05, Aiman dan Hani), Bahagian II (Bab 06–10, Farid dan Nadia serta Hakim dan Mira), Bahagian III (Bab 11–15, Amir dan Sara) dan Bab 17 (Farid dan Nadia).
- Tambah satu fail MDX berasingan dalam `src/content/kisah/` dengan nama kebab-case yang kekal. Ikut struktur Bab 01 termasuk `semakan`, `rujukan` dan `Cite`. `src/lib/suami.ts` menyemak padanan indeks dan menyusun navigasi mengikut nombor.
- `/suami/anatomi/` mengandungi empat rajah SVG dengan 15 label. Uji semua pautan nombor dan petunjuk dengan papan kekunci serta tanpa JavaScript.
- `noindex` tidak menyekat akses. Jangan terbitkan draf atau atlas sehingga semakan klinikal, anatomi, sumber dan sebarang dakwaan undang-undang selesai. Pengesahan sumber bukan kelulusan doktor. Tiada penjanaan foto atau penerbitan automatik.
- [Peta modul](spec/capability-map.md) · [Panduan](spec/SPEC-guide.md) · [Bantuan](spec/SPEC-support.md)

## Local development

Use Node.js `>=22.23.4` and npm. From the repository root:

```sh
npm ci
npm run dev      # local development; stop with Ctrl+C
npm run build    # generate dist/
node --test tests/kitasihat.test.mjs  # check the built routes
npm run preview  # serve the last build locally
```

## Where to edit

| Routes | Source |
| --- | --- |
| `/`, `/anatomi/`, `/bantuan/`, `/privasi/`, `/terma/` | `src/pages/`, `src/components/anatomy/`, `src/data/bantuan.ts` |
| `/topik/`, `/topik/<slug>/`, `/dewasa/topik/<slug>/` | `src/content/topik/*.mdx`, `src/pages/topik/`, `src/pages/dewasa/topik/`, `src/lib/topik.ts` |
| `/kisah/`, `/kisah/<babak>/` | `src/pages/kisah/`, `src/content/*.mdx`, `src/components/story/`, `src/assets/photography/` |
| `/teknik/`, `/posisi/` | `src/pages/teknik/`, `src/pages/posisi/`, `src/data/` |

Shared layouts live in `src/layouts/`, navigation in `src/components/site/` and design tokens in `src/styles/tokens.css`. Keep MDX citation IDs in sync with `src/data/rujukan.json`. Source checks do not replace clinical review. Keep draft labels until a reviewer and date are confirmed.

## Deploy to SSNAS

Requires a POSIX shell, rsync and non-interactive SSH access to SSNAS on port 2222 with a verified host key. Web Station serves `/volume1/web/isterisihat/` at the hostname root, not a subpath. Never upload the repository or credentials.

```sh
npm run deploy            # build and preview the rsync changes; no upload
npm run deploy -- --apply # rebuild and publish the full site after approval
```

Review the file list and back up the current release before applying. Both commands build the current working tree, including uncommitted edits. Stop if unexpected pages appear. `deploy.sh` sends assets before HTML and never deletes remote files. Removed routes therefore require separate cleanup. This is not an atomic release or automatic backup.

After publishing, verify the affected HTTPS pages and their assets against `dist/`. If a release fails, restore the previous assets first and then the previous HTML from the backup. Check for newly introduced routes separately.

## Earlier animation backlog

These are historical proposals, not verified counts of features still needed. Check the active components before scheduling work.

- 36 technique demos and 36 mood loops
- 24 position illustrations and 24 detail views
- 11 category introductions and 3 scroll-driven sequences
