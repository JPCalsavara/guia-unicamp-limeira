import type { Metadata } from 'next';
import { ComponentLibrary } from '@/modules/componentLibrary/ui/ComponentLibrary';
import { fillTemplate } from '@/content/template';
import site from '@/content/ui/site.json';
import text from '@/content/ui/componentLibrary.json';

// Biblioteca de componentes para quem mantem o portal. Fica fora do menu e
// dos buscadores: e documentacao de desenvolvimento, nao conteudo para estudantes.
export const metadata: Metadata = {
  title: fillTemplate(site.metadata.pageTitle, { titulo: text.metadata.title }),
  description: text.metadata.description,
  robots: { index: false, follow: false },
};

export default function ComponentesPage() {
  return <ComponentLibrary />;
}
