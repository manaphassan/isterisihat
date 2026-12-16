import type { Babak } from './kategori';

export type BabakInfo = {
  id: Babak;
  no: number;
  label: string;
  umur: string;
  tempat: string;
  masa: string;
  tajuk: string;
  ringkasan: string;
  /** CSS palette key, see --palet-* tokens */
  palet: 'subuh' | 'pagi' | 'tengahari' | 'petang' | 'senja' | 'malam';
  siap: boolean;
};

export const KISAH: BabakInfo[] = [
  { id: 'anak', no: 1, label: 'Anak', umur: '9–12 tahun', tempat: 'Taman Seri Mahkota, Kuantan', masa: 'Subuh', tajuk: 'Tubuh yang tiada nama', ringkasan: 'Nama sebenar bahagian tubuh, sentuhan selamat, dan haid pertama.', palet: 'subuh', siap: true },
  { id: 'remaja', no: 2, label: 'Remaja', umur: '13–17 tahun', tempat: 'Asrama sekolah menengah', masa: 'Pagi', tajuk: 'Soalan yang tidak boleh ditanya', ringkasan: 'Keputihan, mitos dara, persetujuan dan bahaya dalam talian.', palet: 'pagi', siap: true },
  { id: 'dewasa-muda', no: 3, label: 'Dewasa muda', umur: '18–29 tahun', tempat: 'Kampus, LRT dan kondo di KL', masa: 'Tengah hari', tajuk: 'Nanti pandai sendiri', ringkasan: 'Anatomi, keseronokan, malam pertama, dan sakit yang bukan "biasa".', palet: 'tengahari', siap: true },
  { id: 'ibu', no: 4, label: 'Isteri & ibu', umur: '30–44 tahun', tempat: 'Klinik Kesihatan dan wad bersalin', masa: 'Petang', tajuk: 'Berpantang cara siapa?', ringkasan: 'Buku pink, amalan berpantang, penyusuan dan hubungan selepas bersalin.', palet: 'petang', siap: true },
  { id: 'matang', no: 5, label: 'Matang', umur: '45–59 tahun', tempat: 'Pejabat dan kedai mamak', masa: 'Senja', tajuk: 'Panas yang datang tiba-tiba', ringkasan: 'Perimenopaus, menopaus, kekeringan dan keinginan.', palet: 'senja', siap: true },
  { id: 'opah', no: 6, label: 'Opah', umur: '60 tahun ke atas', tempat: 'Rumah kampung di Pekan', masa: 'Malam', tajuk: 'Cerita yang akhirnya diceritakan', ringkasan: 'Kesihatan lantai pelvis, keintiman selepas menopaus dan soalan pertama daripada Iman.', palet: 'malam', siap: true },
];

export const kisahUrl = (b: BabakInfo) => `/kisah/${b.id}/`;
