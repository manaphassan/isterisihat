export const KATEGORI = ['tubuh', 'kitaran', 'hubungan', 'keseronokan', 'masalah', 'kehamilan'] as const;
export type Kategori = (typeof KATEGORI)[number];

export const KATEGORI_INFO: Record<Kategori, { label: string; desc: string }> = {
  tubuh: { label: 'Tubuh', desc: 'Anatomi, dara dan amalan yang menyentuh tubuh wanita' },
  kitaran: { label: 'Kitaran', desc: 'Haid, keputihan dan hormon' },
  hubungan: { label: 'Hubungan & Persetujuan', desc: 'Apa itu seks, persetujuan dan undang-undang' },
  keseronokan: { label: 'Keseronokan', desc: 'Orgasme, sentuhan kendiri, posisi dan mainan (18+)' },
  masalah: { label: 'Masalah & Rawatan', desc: 'Bila seks terasa sakit dan bila perlu jumpa doktor' },
  kehamilan: { label: 'Kehamilan', desc: 'Kesuburan, kontrasepsi dan kehamilan' },
};

export const BABAK = ['anak', 'remaja', 'dewasa-muda', 'ibu', 'matang', 'opah'] as const;
export type Babak = (typeof BABAK)[number];

export const BABAK_LABEL: Record<Babak, string> = {
  anak: 'Babak 1 · Anak',
  remaja: 'Babak 2 · Remaja',
  'dewasa-muda': 'Babak 3 · Dewasa muda',
  ibu: 'Babak 4 · Isteri & ibu',
  matang: 'Babak 5 · Matang',
  opah: 'Babak 6 · Opah',
};
