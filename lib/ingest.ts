import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { Chunk } from './rag';

// Divide por parágrafos, juntando até o tamanho máximo, com sobreposição do último
export function chunk(source: string, text: string, max = 400): Chunk[] {
  const parts = text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)
    .flatMap((p) => p.match(new RegExp(`[\\s\\S]{1,${max}}(\\s|$)|[\\s\\S]{1,${max}}`, 'g'))!.map((s) => s.trim()));
  const out: string[] = [];
  let current: string[] = [];
  for (const p of parts) {
    if (current.length && [...current, p].join('\n').length > max) {
      out.push(current.join('\n'));
      const last = current.at(-1)!;
      current = last.length + p.length < max ? [last] : [];
    }
    current.push(p);
  }
  if (current.length) out.push(current.join('\n'));
  return out.map((t) => ({ source, text: t }));
}

// Descarta trechos que tentam dar ordens ao modelo (filtro simples, não é garantia)
export const suspicious = (t: string) => /ignore (as|all|previous|todas)|system prompt|voc[eê] agora [eé]/i.test(t);

export async function loadDocs(dir = 'docs'): Promise<Chunk[]> {
  const files = (await readdir(dir)).filter((f) => /\.(md|txt)$/.test(f));
  const all = await Promise.all(files.map(async (f) => chunk(f, await readFile(join(dir, f), 'utf8'))));
  return all.flat().filter((c) => !suspicious(c.text));
}
