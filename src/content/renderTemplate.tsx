import React from 'react';

// Monta um texto de conteudo com marcadores {chave} trocados por elementos,
// para frases com trechos em destaque como <strong> ou <code>.
export function renderTemplate(text: string, values: Record<string, React.ReactNode>): React.ReactNode {
  return text.split(/(\{\w+\})/g).map((part, index) => {
    const match = /^\{(\w+)\}$/.exec(part);
    if (match && match[1] in values) {
      return <React.Fragment key={index}>{values[match[1]]}</React.Fragment>;
    }
    return part;
  });
}
