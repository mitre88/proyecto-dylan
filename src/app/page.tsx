"use client";

import Link from "next/link";
import { useMemo } from "react";
import { motion } from "framer-motion";
import {
  TOTAL_CHALLENGES,
  TOTAL_LESSONS,
  TOTAL_XP,
  WORLDS,
} from "@/data/worlds";
import { useProgress } from "@/hooks/useProgress";
import WorldCard from "@/components/WorldCard";
import XPBar from "@/components/XPBar";
import DylanAvatar from "@/components/DylanAvatar";
import PixelButton from "@/components/PixelButton";

export default function HomePage() {
  const { state, hydrated, hasGem, isLessonDone, isChallengeDone } =
    useProgress();

  const lessonsDone = state.completedLessons.length;
  const challengesDone = state.completedChallenges.length;

  const continueHref = useMemo(() => {
    if (!state.lastVisited) return null;
    const { worldSlug, type, id } = state.lastVisited;
    return type === "lesson"
      ? `/mundo/${worldSlug}/leccion/${id}`
      : `/mundo/${worldSlug}/desafio/${id}`;
  }, [state.lastVisited]);

  return (
    <div className="px-4 sm:px-8 py-6 sm:py-10 max-w-6xl mx-auto w-full">
      <header className="text-center mb-6 sm:mb-10">
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display text-[14px] sm:text-2xl leading-relaxed text-white drop-shadow-[3px_3px_0_#000]"
        >
          PROYECTO DYLAN
        </motion.h1>
        <p className="font-body text-xl sm:text-2xl text-white drop-shadow-[2px_2px_0_#000] mt-2">
          Aprende programación e IA — al estilo Minecraft
        </p>
      </header>

      <section className="flex flex-col sm:flex-row items-center sm:items-end gap-4 sm:gap-8 mb-6 pixel-border bg-[#1A1A1A]/70 backdrop-blur-sm p-4 sm:p-6">
        <div className="flex items-center gap-4">
          <DylanAvatar
            color={hydrated ? state.avatar.color : "#5DBB46"}
            mood="happy"
            size={80}
          />
          <div>
            <p className="font-display text-[10px] sm:text-xs text-white drop-shadow-[2px_2px_0_#000]">
              {hydrated ? `Hola, ${state.avatar.name}` : "Hola, Dylan"}
            </p>
            <p className="font-body text-base sm:text-lg text-[#F8C300] mt-1">
              {hydrated
                ? `${lessonsDone}/${TOTAL_LESSONS} lecciones · ${challengesDone}/${TOTAL_CHALLENGES} desafíos`
                : "cargando…"}
            </p>
            <p className="font-body text-base text-white">
              {hydrated
                ? `${state.earnedGems.length}/${WORLDS.length} mundos conquistados`
                : ""}
            </p>
          </div>
        </div>
        <div className="flex-1 w-full">
          <XPBar
            xp={hydrated ? state.xp : 0}
            maxXP={TOTAL_XP + TOTAL_LESSONS * 25}
            label="XP TOTAL"
          />
        </div>
        <div className="flex flex-col gap-2 w-full sm:w-auto">
          {continueHref && (
            <PixelButton href={continueHref} variant="gold" size="sm" fullWidth>
              ▶ Continuar
            </PixelButton>
          )}
          <PixelButton href="/perfil" variant="dirt" size="sm" fullWidth>
            Mi perfil
          </PixelButton>
        </div>
      </section>

      <h2 className="font-display text-[11px] sm:text-sm text-white drop-shadow-[2px_2px_0_#000] mb-3 sm:mb-5 mt-6">
        🗺  MAPA DE MUNDOS
      </h2>

      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        {WORLDS.map((w, i) => {
          const totalItems = w.lessons.length + w.challenges.length;
          const doneItems =
            w.lessons.filter((l) => isLessonDone(l.id)).length +
            w.challenges.filter((c) => isChallengeDone(c.id)).length;
          return (
            <WorldCard
              key={w.id}
              world={w}
              progress={hydrated ? doneItems / totalItems : 0}
              earnedGem={hydrated ? hasGem(`${w.slug}-${w.gem}`) : false}
              index={i}
            />
          );
        })}
      </section>

      <footer className="mt-10 text-center font-body text-base text-white drop-shadow-[2px_2px_0_#000]">
        <p>Hecho con cariño por papá Alex 💚</p>
        <p className="mt-2 text-sm opacity-80">
          Tu progreso se guarda en este dispositivo (sin cookies, sin
          servidores).
        </p>
        <p className="mt-3">
          <Link href="/perfil" className="underline">
            Personalizar avatar
          </Link>
        </p>
      </footer>
    </div>
  );
}
