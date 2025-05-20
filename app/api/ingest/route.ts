import { writeFile } from 'node:fs/promises';
import { suspicious } from '../../../lib/ingest';

export async function POST(req: Request) {
  if (!process.env.INGEST_TOKEN || req.headers.get('authorization') !== `Bearer ${process.env.INGEST_TOKEN}`)
    return Response.json({ error: 'não autorizado' }, { status: 401 });
  const { name, text } = await req.json().catch(() => ({}));
  if (!/^[a-z0-9-]{1,40}$/.test(name ?? '') || typeof text !== 'string' || text.length > 50_000 || suspicious(text))
    return Response.json({ error: 'documento inválido' }, { status: 422 });
  await writeFile(`docs/${name}.md`, text, { flag: 'wx' }).catch(() => { throw new Error('documento já existe'); });
  return Response.json({ ok: true }, { status: 201 });
}
