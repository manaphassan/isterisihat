const aliases: Record<string, string> = {
  period: 'haid', menstruasi: 'haid', datangbulan: 'haid', lambat: 'lewat',
  mengandung: 'hamil', kehamilan: 'hamil', melahirkan: 'bersalin', beranak: 'bersalin',
  menopause: 'menopaus', libido: 'keinginan', nafsu: 'keinginan', berminat: 'keinginan',
  onani: 'masturbasi', persetubuhan: 'seks', consent: 'persetujuan',
  tolong: 'bantuan', pertolongan: 'bantuan', sokongan: 'bantuan', help: 'bantuan',
};

export function words(value: string): string[] {
  const tokens = value.toLowerCase().replace(/\bdatang bulan\b/g, 'haid').match(/[a-z0-9]+/g) ?? [];
  return tokens.map(word => Object.hasOwn(aliases, word) ? aliases[word] : word);
}
