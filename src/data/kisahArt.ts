import type { ImageMetadata } from 'astro';
import type { Babak } from './kategori';
import kelas from '../assets/photography/kelas.jpg';
import basikal from '../assets/photography/basikal.jpg';
import kl from '../assets/photography/kl.jpg';
import bayi from '../assets/photography/bayi.jpg';
import matang from '../assets/photography/matang/01-cover.jpg';
import senja from '../assets/photography/senja.jpg';

export const scenes: Record<Babak, { image: ImageMetadata; excerpt: string }> = {
  anak: { image: kelas, excerpt: 'Bila loceng berbunyi, dia masih duduk di situ, menangis senyap-senyap. Dari luar, kedengaran suara kawannya, Farah.' },
  remaja: { image: basikal, excerpt: 'Lampu asrama sudah lama padam apabila Aisyah berbisik ke katil atas, “Farah, kau tidur dah?”' },
  'dewasa-muda': { image: kl, excerpt: 'Petang sebelum akad nikah, Aisyah cuba bertanya kepada Mak tentang malam pertama. Mak tengah membetulkan kelim baju. Jarum di tangannya terhenti sekejap.' },
  ibu: { image: bayi, excerpt: 'Hari ketiga di rumah, Aisyah menangis sebab sebiji telur.' },
  matang: { image: matang, excerpt: 'Esoknya di pejabat, dia baca e-mel yang sama empat kali. Akhirnya dia telefon Mei Ling.' },
  opah: { image: senja, excerpt: '“Opah, kenapa kita dah tak pergi tengok orang memancing?”' },
};
