"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Lesson, World } from "@/types";
import { useProgress } from "@/hooks/useProgress";
import { useEffect } from "react";
import CodeTerminal from "./CodeTerminal";
import PixelButton from "./PixelButton";

interface Props {
  world: World;
  lesson: Lesson;
  next: Lesson | null;
  /** First challenge if no more lessons */
  fallbackChallengeId?: string;
}

export default function LessonView({ world, lesson, next, fallbackChallengeId }: Props) {
  const { isLessonDone, completeLesson, setLastVisited } = useProgress();
  const done = isLessonDone(lesson.id);

  useEffect(() => {
    setLastVisited({ worldSlug: world.slug, type: "lesson", id: lesson.id });
  }, [world.slug, lesson.id, setLastVisited]);

  function markDone() {
    completeLesson(lesson.id, 25);
  }

  const paragraphs = lesson.body.split("\n\n");

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      <Link
        href={`/mundo/${world.slug}`}
        className="font-display text-[9px] text-white drop-shadow-[2px_2px_0_#000] uppercase"
      >
        ← {world.name}
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-4 pixel-border bg-[#F4E4BC] p-5 sm:p-7"
      >
        <div className="flex items-center gap-3 mb-3">
          <span className="text-3xl sm:text-4xl">{lesson.emoji}</span>
          <h1 className="font-display text-sm sm:text-base text-[#1A1A1A] leading-relaxed">
            {lesson.title}
          </h1>
        </div>
        <div className="space-y-4 font-body text-lg sm:text-xl text-[#3A2618] leading-snug">
          {paragraphs.map((p, i) => (
            <p key={i} className="whitespace-pre-line">
              {p}
            </p>
          ))}
        </div>

        {lesson.example && (
          <div className="mt-6">
            <CodeTerminal
              language={lesson.example.language}
              code={lesson.example.code}
              output={lesson.example.output}
            />
          </div>
        )}
      </motion.div>

      <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        <PixelButton
          variant={done ? "stone" : "grass"}
          size="md"
          onClick={markDone}
          disabled={done}
        >
          {done ? "✓ Completada" : "Marcar como leída (+25 XP)"}
        </PixelButton>
        {next ? (
          <PixelButton
            href={`/mundo/${world.slug}/leccion/${next.id}`}
            variant="diamond"
            size="md"
          >
            Siguiente lección →
          </PixelButton>
        ) : fallbackChallengeId ? (
          <PixelButton
            href={`/mundo/${world.slug}/desafio/${fallbackChallengeId}`}
            variant="gold"
            size="md"
          >
            Pasar a desafíos →
          </PixelButton>
        ) : (
          <PixelButton href={`/mundo/${world.slug}`} variant="dirt" size="md">
            Volver al mundo
          </PixelButton>
        )}
      </div>
    </article>
  );
}
