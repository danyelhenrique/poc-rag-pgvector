import { loadDocs } from '../lib/ingest';
import { searchMemory } from '../lib/rag';

export const CASES = [
  ['como redefinir minha senha', 'senha.md'], ['prazo do reembolso', 'reembolso.md'], ['agendar férias', 'ferias.md'],
  ['trabalho remoto quantos dias', 'remoto.md'], ['senha expira quando', 'senha.md'], ['despesas acima de 500', 'reembolso.md'],
] as const;

export async function evaluate(k = 3) {
  const docs = await loadDocs();
  let hits = 0, mrr = 0;
  for (const [q, expected] of CASES) {
    const rank = (await searchMemory(docs, q, k)).findIndex((h) => h.source === expected);
    if (rank >= 0) { hits++; mrr += 1 / (rank + 1); }
  }
  return { casos: CASES.length, [`hit@${k}`]: hits / CASES.length, mrr: mrr / CASES.length };
}

if (process.argv[1]?.endsWith('eval.ts')) evaluate().then(console.log);
