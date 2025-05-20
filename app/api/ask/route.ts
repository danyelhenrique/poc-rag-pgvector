import { loadDocs } from '../../../lib/ingest';
import { answer, buildContext, searchMemory, searchPg } from '../../../lib/rag';

export async function POST(req: Request) {
  const start = Date.now();
  const { question } = await req.json().catch(() => ({}));
  if (typeof question !== 'string' || !question.trim() || question.length > 500)
    return Response.json({ error: 'pergunta inválida' }, { status: 400 });
  try {
    const docs = await loadDocs();
    const url = process.env.DATABASE_URL;
    const context = buildContext(url ? await searchPg(url, docs, question) : await searchMemory(docs, question));
    return Response.json({
      answer: await answer(question, context),
      sources: context.map((c) => ({ source: c.source, score: Number(c.score.toFixed(3)), text: c.text })),
      ms: Date.now() - start,
    });
  } catch (e) {
    console.error(e);
    return Response.json({ error: 'falha ao consultar' }, { status: 502 });
  }
}
