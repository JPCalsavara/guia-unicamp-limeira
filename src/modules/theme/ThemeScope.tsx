// Aplica um tema a um trecho da pagina, sem depender do curso salvo.
// Usado nas paginas de curso: /cursos/eng-ambiental mostra o tema do curso
// mesmo para quem escolheu outro curso ou nenhum.
import React, { type ReactNode } from 'react';
import { THEME_ATTRIBUTE } from './css';

export function ThemeScope({ themeId, children }: { themeId: string | null; children: ReactNode }) {
  if (!themeId) return <>{children}</>;
  return (
    <div {...{ [THEME_ATTRIBUTE]: themeId }} style={{ display: 'contents' }}>
      {children}
    </div>
  );
}
