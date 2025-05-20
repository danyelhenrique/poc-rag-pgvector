'use client';
import { useState } from 'react';

interface Result { answer?: string; error?: string; ms?: number; sources?: { source: string; score: number; text: string }[] }

export default function Page() {
  const [question, setQuestion] = useState('');
  const [history, setHistory] = useState<{ q: string; r: Result }[]>([]);
  const [busy, setBusy] = useState(false);

  async function ask(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const r: Result = await fetch('/api/ask', { method: 'POST', body: JSON.stringify({ question }) })
      .then((res) => res.json()).catch(() => ({ error: 'falha no servidor' }));
    setHistory((h) => [{ q: question, r }, ...h]);
    setBusy(false);
    setQuestion('');
  }

  return (
    <main>
      <h1>Pergunte aos documentos</h1>
      <form onSubmit={ask} style={{ display: 'flex', gap: 8 }}>
        <input style={{ flex: 1, padding: 8 }} value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="Como redefinir a senha?" aria-label="Pergunta" />
        <button disabled={busy || !question.trim()}>{busy ? 'Buscando...' : 'Perguntar'}</button>
      </form>
      {history.map(({ q, r }, i) => (
        <section key={history.length - i} style={{ borderTop: '1px solid #ccc', marginTop: 16 }}>
          <h3>{q}</h3>
          <p style={{ whiteSpace: 'pre-wrap' }}>{r.answer ?? r.error}</p>
          {r.sources?.map((s, j) => (
            <details key={j}><summary>{s.source} (relevância {s.score})</summary>{s.text}</details>
          ))}
          {r.ms !== undefined && <small>{r.ms} ms</small>}
        </section>
      ))}
    </main>
  );
}
