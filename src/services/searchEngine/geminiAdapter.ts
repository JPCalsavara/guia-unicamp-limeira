import { searchIndex, SearchDocument } from '@/data/searchIndex';
import { AiSearchResult } from './types';
import { performLocalSearch } from './localVectorAdapter';
import { fillTemplate } from '@/content/template';
import text from '@/content/ui/search.json';

// Marcador que o modelo usa para listar os documentos citados na resposta.
const MARKER = 'DOCUMENTOS_RELEVANTES:';

type FetchLike = typeof globalThis.fetch;

export async function askGeminiSearch(
  query: string,
  apiKey: string,
  fetchImpl: FetchLike = globalThis.fetch
): Promise<AiSearchResult> {
  const trimmedKey = apiKey.trim();
  if (!trimmedKey) {
    throw new Error(text.assistant.missingKey);
  }

  // Prepara catalogo resumido para injetar no contexto da LLM
  const catalogContext = searchIndex
    .map(
      (item) =>
        `ID: ${item.id}\nTitulo: ${item.title}\nPagina: ${item.page}\nURL: ${item.url}\nResumo: ${item.summary}\nPalavras-chave: ${item.keywords.join(', ')}`
    )
    .join('\n---\n');

  const systemInstruction = fillTemplate(text.assistant.instruction, { catalogo: catalogContext, marcador: MARKER });

  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${trimmedKey}`;

  const payload = {
    contents: [
      {
        role: 'user',
        parts: [{ text: fillTemplate(text.assistant.question, { instrucao: systemInstruction, pergunta: query }) }],
      },
    ],
    generationConfig: {
      temperature: 0.2,
      maxOutputTokens: 600,
    },
  };

  const response = await fetchImpl(apiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    const msg = errorData?.error?.message || fillTemplate(text.assistant.requestError, { status: response.status });
    throw new Error(msg);
  }

  const data = await response.json();
  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || text.assistant.emptyAnswer;

  // Extrai IDs relevantes se presentes
  let cleanAnswer = rawText;
  const recommendedDocs: SearchDocument[] = [];

  if (rawText.includes(MARKER)) {
    const parts = rawText.split(MARKER);
    cleanAnswer = parts[0].trim();
    const idsPart = parts[1] || '';
    const ids = idsPart
      .split(',')
      .map((id: string) => id.trim())
      .filter(Boolean);

    ids.forEach((id: string) => {
      const found = searchIndex.find((doc) => doc.id === id);
      if (found && !recommendedDocs.some((d) => d.id === found.id)) {
        recommendedDocs.push(found);
      }
    });
  }

  // Se nao vieram IDs explicitos, faz fallback para busca local dos termos da pergunta
  if (recommendedDocs.length === 0) {
    const fallbackMatches = performLocalSearch(query, 3);
    recommendedDocs.push(...fallbackMatches);
  }

  return {
    answer: cleanAnswer,
    recommendedDocs,
  };
}
