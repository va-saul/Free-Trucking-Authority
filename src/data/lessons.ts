import type { RichLesson } from "./types";
import { LESSONS_PART_1 } from "./lessonsPart1";
import { LESSONS_PART_2 } from "./lessonsPart2";

export const ALL_LESSONS: RichLesson[] = [...LESSONS_PART_1, ...LESSONS_PART_2];

export function getLessonBySlug(slug: string): RichLesson | undefined {
  return ALL_LESSONS.find((lesson) => lesson.slug === slug);
}

export function getAdjacentLessons(slug: string): {
  prev: RichLesson | null;
  next: RichLesson | null;
} {
  const index = ALL_LESSONS.findIndex((l) => l.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? ALL_LESSONS[index - 1] : null,
    next: index < ALL_LESSONS.length - 1 ? ALL_LESSONS[index + 1] : null,
  };
}
