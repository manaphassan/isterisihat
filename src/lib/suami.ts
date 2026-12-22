import { getCollection, type CollectionEntry } from 'astro:content';
import indeks from '../../spec/kandungan.md?raw';

export const bahagian = indeks.split(/^## /m).slice(1).map((teks, i) => {
  const [tajuk, ...baris] = teks.trim().split(/\r?\n/);
  if (baris.length !== 5) throw new Error(`Bahagian ${tajuk} mesti mempunyai lima bab`);
  const bab = baris.map((line, j) => {
    const match = /^(\d{2})\. (.+)$/.exec(line);
    if (!match || Number(match[1]) !== 5 * i + j + 1) throw new Error(`Nombor bab tidak sah: ${line}`);
    return { nombor: Number(match[1]), tajuk: match[2] };
  });
  return { tajuk, bab };
});
if (bahagian.length !== 12) throw new Error('Indeks SuamiSihat mesti mempunyai 12 bahagian');

export const babUrl = (entry: CollectionEntry<'kisah'>) => `/suami/kisah/${entry.id}/`;
export const noBab = (n: number) => String(n).padStart(2, '0');

export async function bacaan() {
  const entries = await getCollection('kisah');
  const seen = new Set<number>();
  for (const { id, data, body } of entries) {
    const expected = bahagian[data.bahagian - 1].bab.find(b => b.nombor === data.nombor);
    if (!body?.trim() || seen.has(data.nombor) || expected?.tajuk !== data.tajuk || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) {
      throw new Error(`Semak isi, slug, nombor, bahagian dan tajuk bab: ${id}`);
    }
    seen.add(data.nombor);
  }
  return entries.sort((a,b) => a.data.nombor - b.data.nombor);
}
