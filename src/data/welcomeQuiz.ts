import {
  CourseId,
  JourneyStage,
  StudentPriority,
  StudentAvailability,
} from '@/types/studentProfile';
import { CAMPUSES, COURSES, getCourseYears, type CampusId } from '@/data/courses';
import { fillTemplate } from '@/content/template';
import content from '@/content/data/welcomeQuiz.json';

export type QuizStepId = 'campus' | 'curso' | 'momento' | 'interesse' | 'carga';

export interface QuizOption<T extends string | number> {
  value: T;
  label: string;
  description: string;
}

export interface QuizCampusStep {
  id: 'campus';
  title: string;
  question: string;
  options: QuizOption<CampusId>[];
}

export interface QuizCourseStep {
  id: 'curso';
  title: string;
  question: string;
  options: QuizOption<CourseId>[];
}

export interface QuizMomentStep {
  id: 'momento';
  title: string;
  question: string;
  options: QuizOption<JourneyStage>[];
}

export interface QuizPriorityStep {
  id: 'interesse';
  title: string;
  question: string;
  options: QuizOption<StudentPriority>[];
}

export interface QuizAvailabilityStep {
  id: 'carga';
  title: string;
  question: string;
  options: QuizOption<StudentAvailability>[];
}

export type QuizStep =
  | QuizCampusStep
  | QuizCourseStep
  | QuizMomentStep
  | QuizPriorityStep
  | QuizAvailabilityStep;

export const quizCampusStep: QuizCampusStep = content.quizCampusStep as QuizCampusStep;

export const quizCourseStep: QuizCourseStep = {
  ...(content.quizCourseStep as QuizCourseStep),
  options: [
    ...(content.quizCourseStep.options as QuizOption<CourseId>[]),
    ...COURSES.filter((course) => course.id !== 'bsi' && course.id !== 'tads').map((course) => ({
      value: course.id,
      label: course.name,
      description: fillTemplate(content.courseOptionDescription, {
        unidade: CAMPUSES.find((campus) => campus.id === course.campus)?.name ?? '',
        anos: content.yearsInWords[String(getCourseYears(course.id)) as keyof typeof content.yearsInWords],
      }),
    })),
  ],
};

export const quizMomentStep: QuizMomentStep = content.quizMomentStep as QuizMomentStep;

export const quizPriorityStep: QuizPriorityStep = content.quizPriorityStep as QuizPriorityStep;

export const quizAvailabilityStep: QuizAvailabilityStep = content.quizAvailabilityStep as QuizAvailabilityStep;

export const welcomeQuizSteps: QuizStep[] = [
  quizCampusStep,
  quizCourseStep,
  quizMomentStep,
  quizPriorityStep,
  quizAvailabilityStep,
];
