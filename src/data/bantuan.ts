// Tarikh capaian laman sumber, bukan semakan klinikal atau ujian panggilan.
export const TARIKH_SUMBER = '2026-12-21';
export const TALIAN_DISAHKAN = false;

const wao = 'https://wao.org.my/getting-help-for-domestic-violence/';

export const TALIAN = [
  {
    nama: 'Kecemasan', nombor: '999', tel: '999',
    nota: 'Bahaya segera · Polis atau ambulans',
    sumber: 'https://www.malaysia.gov.my/en/topics/mers-999-emergency-line',
  },
  {
    nama: 'Talian Kasih (KPWKM)', nombor: '15999', tel: '15999',
    whatsapp: '60192615999', nomborWhatsApp: '019-261 5999',
    nota: 'Penderaan, pengabaian kanak-kanak dan perlindungan · 24 jam',
    sumber: 'https://www.malaysia.gov.my/en/personas/women/housewife/talian-kasih-15999',
  },
  {
    nama: "Women's Aid Organisation (WAO)", nombor: '03-3000 8858', tel: '+60330008858',
    nota: 'Keganasan rumah tangga dan seksual · 9 pagi hingga 5 petang',
    sumber: wao,
  },
  {
    nama: 'TINA (WAO)', nombor: '018-988 8058', sms: '+60189888058',
    whatsapp: '60189888058', nomborWhatsApp: '018-988 8058',
    nota: 'Jika anda tidak boleh bercakap · SMS atau WhatsApp sahaja · 24 jam',
    sumber: wao,
  },
  {
    nama: 'Befrienders KL', nombor: '03-7627 2929', tel: '+60376272929',
    nota: 'Sokongan emosi · 24 jam',
    sumber: 'https://www.befrienders.org.my/centre-in-malaysia',
  },
] as const;
