import { notFound } from "next/navigation";
import {
  findLesson,
  findWorld,
  getNextLesson,
  WORLDS,
} from "@/data/worlds";
import LessonView from "@/components/LessonView";

export function generateStaticParams() {
  return WORLDS.flatMap((w) =>
    w.lessons.map((l) => ({ slug: w.slug, id: l.id })),
  );
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string; id: string }>;
}) {
  const { slug, id } = await params;
  const world = findWorld(slug);
  const lesson = findLesson(slug, id);
  if (!world || !lesson) notFound();
  const next = getNextLesson(slug, id);
  return (
    <LessonView
      world={world}
      lesson={lesson}
      next={next}
      fallbackChallengeId={world.challenges[0]?.id}
    />
  );
}
