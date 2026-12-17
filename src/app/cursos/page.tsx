import type { Metadata } from 'next';
import { CoursesIndex } from '@/components/layout/CoursesIndex/CoursesIndex';
import { getCoursesIndex } from '@/content';

export const metadata: Metadata = {
  title: `${getCoursesIndex().header.title} | Guia Limeira`,
  description: getCoursesIndex().header.description,
};

export default function CursosPage() {
  return <CoursesIndex />;
}
