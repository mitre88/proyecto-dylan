"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { World } from "@/types";
import { useProgress } from "@/hooks/useProgress";
import Block from "@/components/Block";
import PixelButton from "@/components/PixelButton";
import GemReward from "@/components/GemReward";

interface Props {
  world: World;
}

export default function WorldDetailClient({ world }: Props) {
  const { hydrated, isLessonDone, isChallengeDone, hasGem } = useProgress();
  const gemEarned = hydrated && hasGem(`${world.slug}-${world.gem}`);

  return (
    <div className="px-4 sm:px-8 py-6 sm:py-10 max-w-4xl mx-auto w-full">
      <Link
        href="/"
        className="font-display text-[9px] text-white drop-shadow-[2px_2px_0_#000] uppercase"
      >
        ← Mapa de mundos
      </Link>

      <motion.header
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-4 pixel-border bg-[#F4E4BC] p-5 sm:p-7"
      >
        <div className="flex items-center gap-4 mb-4">
          <Block variant={world.block} size={64} />
          <div>
            <p className="font-display text-[9px] text-[#3A2618] uppercase">
              Mundo {String(world.id).padStart(2, "0")} · {world.biome}
            </p>
            <h1 className="font-display text-sm sm:text-base text-[#1A1A1A] mt-2">
              {world.name}
            </h1>
            <p className="font-body text-lg text-[#3A2618] mt-1">
              {world.tagline}
            </p>
          </div>
        </div>
        <p className="font-body text-lg sm:text-xl text-[#3A2618] whitespace-pre-line leading-snug">
          {world.intro}
        </p>
      </motion.header>

      {/* Lessons */}
      <section className="mt-8">
        <h2 className="font-display text-[11px] sm:text-sm text-white drop-shadow-[2px_2px_0_#000] mb-3 uppercase">
          📖 Lecciones
        </h2>
        <ol className="space-y-3">
          {world.lessons.map((l, i) => {
            const done = hydrated && isLessonDone(l.id);
            return (
              <li key={l.id}>
                <Link
                  href={`/mundo/${world.slug}/leccion/${l.id}`}
                  className="block pixel-border bg-[#F4E4BC] p-3 sm:p-4 hover:bg-[#FFF1C9] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{l.emoji}</span>
                    <div className="flex-1">
                      <p className="font-display text-[10px] sm:text-[11px] text-[#1A1A1A] leading-relaxed">
                        Lección {i + 1}: {l.title}
                      </p>
                    </div>
                    <span className="font-display text-[9px] text-[#F8C300] whitespace-nowrap">
                      {done ? "✓ +25" : "+25 XP"}
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Challenges */}
      <section className="mt-8">
        <h2 className="font-display text-[11px] sm:text-sm text-white drop-shadow-[2px_2px_0_#000] mb-3 uppercase">
          🗡 Desafíos
        </h2>
        <ol className="space-y-3">
          {world.challenges.map((c, i) => {
            const done = hydrated && isChallengeDone(c.id);
            const kindLabel: Record<typeof c.kind, string> = {
              quiz: "Quiz",
              dragdrop: "Ordenar bloques",
              fillblank: "Completa el código",
              predict: "¿Qué imprime?",
            };
            return (
              <li key={c.id}>
                <Link
                  href={`/mundo/${world.slug}/desafio/${c.id}`}
                  className="block pixel-border bg-[#F4E4BC] p-3 sm:p-4 hover:bg-[#FFF1C9] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-display text-[12px] text-[#D6243A]">⚔</span>
                    <div className="flex-1">
                      <p className="font-display text-[10px] sm:text-[11px] text-[#1A1A1A] leading-relaxed">
                        Desafío {i + 1}: {c.title}
                      </p>
                      <p className="font-body text-base text-[#3A2618] mt-1">
                        {kindLabel[c.kind]}
                      </p>
                    </div>
                    <span className="font-display text-[9px] text-[#F8C300] whitespace-nowrap">
                      {done ? `✓ +${c.xp}` : `+${c.xp} XP`}
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Gem */}
      <section className="mt-8 pixel-border bg-[#1A1A1A] p-5 text-center">
        <p className="font-display text-[10px] text-[#F8C300] mb-3 drop-shadow-[2px_2px_0_#000]">
          {gemEarned ? "★ COFRE DESBLOQUEADO" : "🔒 COFRE DEL MUNDO"}
        </p>
        <div className="flex justify-center mb-3">
          <GemReward
            kind={world.gem}
            size={72}
            spin={gemEarned}
            label={gemEarned ? "GANADA" : "PENDIENTE"}
          />
        </div>
        <p className="font-body text-base sm:text-lg text-white">
          {gemEarned
            ? world.reward
            : "Termina los desafíos para ganarte tu gema."}
        </p>
      </section>

      <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        <PixelButton href="/" variant="dirt" size="md">
          ← Mapa de mundos
        </PixelButton>
        {world.lessons[0] && (
          <PixelButton
            href={`/mundo/${world.slug}/leccion/${world.lessons[0].id}`}
            variant="grass"
            size="md"
          >
            Empezar primera lección →
          </PixelButton>
        )}
      </div>
    </div>
  );
}
