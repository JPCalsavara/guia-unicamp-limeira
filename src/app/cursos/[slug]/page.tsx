import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CoursePageView } from '@/components/layout/CoursePageView/CoursePageView';
import { getCoursePage } from '@/content';
import { COURSES, getCourse, isCourseId } from '@/data/courses';
import { fillTemplate } from '@/content/template';
import text from '@/content/ui/site.json';

interface CoursePageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return COURSES.map((course) => ({ slug: course.id }));
}

export async function generateMetadata({ params }: CoursePageProps): Promise<Metadata> {
  const { slug } = await params;
  if (!isCourseId(slug)) return {};
  const page = getCoursePage(slug);
  return {
    title: fillTemplate(text.metadata.pageTitle, { titulo: getCourse(slug).name }),
    description: page.header.description,
  };
}

export default async function CoursePage({ params }: CoursePageProps) {
  const { slug } = await params;
  if (!isCourseId(slug)) notFound();
  return <CoursePageView content={getCoursePage(slug)} />;
}
