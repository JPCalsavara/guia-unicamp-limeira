import type { Metadata } from 'next';
import { CoursesIndex } from '@/components/layout/CoursesIndex/CoursesIndex';
import { getCoursesIndex } from '@/content';
import { fillTemplate } from '@/content/template';
import text from '@/content/ui/site.json';

export const metadata: Metadata = {
  title: fillTemplate(text.metadata.pageTitle, { titulo: getCoursesIndex().header.title }),
  description: getCoursesIndex().header.description,
};

export default function CursosPage() {
  return <CoursesIndex />;
}
