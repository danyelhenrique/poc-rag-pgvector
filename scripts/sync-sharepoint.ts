// Copia .md e .txt de uma biblioteca do SharePoint/OneDrive para docs/ (permissão Files.Read.All ou Sites.Selected)
import { writeFile } from 'node:fs/promises';
import { basename } from 'node:path';
import { graph, graphOn } from '../lib/graph';
import { suspicious } from '../lib/ingest';

async function main() {
  if (!graphOn() || !process.env.GRAPH_DRIVE_ID) throw new Error('defina GRAPH_* e GRAPH_DRIVE_ID');
  const drive = `/drives/${process.env.GRAPH_DRIVE_ID}`;
  const { value } = (await (await graph(`${drive}/root/children?$top=200`)).json()) as { value: { id: string; name: string }[] };
  for (const item of value.filter((i) => /\.(md|txt)$/.test(i.name))) {
    const text = await (await graph(`${drive}/items/${item.id}/content`)).text();
    if (!suspicious(text)) await writeFile(`docs/${basename(item.name)}`, text);
  }
}
main();
