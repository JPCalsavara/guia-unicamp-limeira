import React from 'react';

// Destaques marcados com **texto** viram negrito.
export function renderEmphasis(text: string): React.ReactNode[] {
  return text.split(/\*\*(.+?)\*\*/).map((part, index) =>
    index % 2 === 1 ? <strong key={index}>{part}</strong> : part
  );
}
