# RAG com PGVector e Next.js

Responde perguntas sobre documentos, citando as fontes.

```mermaid
flowchart LR
  D[docs/] --> C[Chunking e filtro] --> E[Embeddings] --> V[(PGVector ou memória)]
  Q[Pergunta] --> V --> X[Orçamento de contexto] --> L[LLM] --> UI[Next.js]
```

## Funcionalidades

- Ingestão de arquivos e por API com token
- Chunking com sobreposição
- Filtro simples de prompt injection
- Interface com histórico, fontes, relevância e tempo
- Avaliação de busca com hit@k e MRR

## Como rodar

Variáveis em [.env.example](.env.example). A IA usa qualquer API compatível com OpenAI (Ollama: `LLM_BASE_URL=http://localhost:11434/v1`).

```bash
npm install
npm test && npm run eval
npm run dev
# com PGVector: docker compose up -d
# DATABASE_URL=postgres://postgres:poc@localhost:5544/postgres npm run dev
```

## Tela (Next.js)

`npm run dev`

## Plataformas conectadas

- **Microsoft Graph**: `npm run sync` copia documentos do SharePoint ou OneDrive
- **Azure AI Foundry ou APIM para o LLM**: basta ajustar `LLM_BASE_URL` e `APIM_SUBSCRIPTION_KEY`

Os conectores de Azure, Microsoft Graph e Databricks estão prontos para receber credenciais e **não foram testados contra os serviços reais**.

## Limites

Sem `GEMINI_API_KEY` o embedding é por palavras e não entende sinônimos. A avaliação tem só 6 casos. A consulta não tem autenticação. No PGVector, os documentos removidos continuam no índice.
