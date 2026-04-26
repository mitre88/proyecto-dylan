"use client";

import Link from "next/link";
import { useEffect } from "react";
import { motion } from "framer-motion";
import type { Challenge, World } from "@/types";
import { useProgress } from "@/hooks/useProgress";
import ChallengeQuiz from "./challenges/ChallengeQuiz";
import ChallengeFillBlank from "./challenges/ChallengeFillBlank";
import ChallengePredict from "./challenges/ChallengePredict";
import ChallengeDragDrop from "./challenges/ChallengeDragDrop";
import PixelButton from "./PixelButton";
import GemReward from "./GemReward";

interface Props {
  world: World;
  challenge: Challenge;
  next: Challenge | null;
}

export default function ChallengeView({ world, challenge, next }: Props) {
  const {
    isChallengeDone,
    completeChallenge,
    earnGem,
    setLastVisited,
    state,
  } = useProgress();
  const done = isChallengeDone(challenge.id);

  useEffect(() => {
    setLastVisited({ worldSlug: world.slug, type: "challenge", id: challenge.id });
  }, [world.slug, challenge.id, setLastVisited]);

  // Check if this is the LAST challenge — give gem
  const isLast = world.challenges[world.challenges.length - 1].id === challenge.id;
  const allDoneAfterThis =
    isLast &&
    world.challenges.every(
      (c) =>
        c.id === challenge.id || state.completedChallenges.includes(c.id),
    );

  function onSolved() {
    completeChallenge(challenge.id, challenge.xp);
    if (isLast) {
      earnGem(`${world.slug}-${world.gem}`);
    }
  }

  function renderInner() {
    switch (challenge.kind) {
      case "quiz":
        return <ChallengeQuiz challenge={challenge} onSolved={onSolved} alreadyDone={done} />;
      case "fillblank":
        return <ChallengeFillBlank challenge={challenge} onSolved={onSolved} alreadyDone={done} />;
      case "predict":
        return <ChallengePredict challenge={challenge} onSolved={onSolved} alreadyDone={done} />;
      case "dragdrop":
        return <ChallengeDragDrop challenge={challenge} onSolved={onSolved} alreadyDone={done} />;
    }
  }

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
        <div className="flex items-center justify-between mb-4 gap-3">
          <h1 className="font-display text-sm sm:text-base text-[#1A1A1A] leading-relaxed">
            🗡 {challenge.title}
          </h1>
          <span className="font-display text-[10px] text-[#F8C300] bg-[#222] px-3 py-2 pixel-border-thin">
            +{challenge.xp} XP
          </span>
        </div>
        <div className="bg-[#222] p-4 sm:p-5 pixel-border-thin">{renderInner()}</div>

        {(done || allDoneAfterThis) && isLast && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-6 pixel-border bg-[#1A1A1A] p-5 text-center"
          >
            <p className="font-display text-[10px] text-[#F8C300] mb-3 drop-shadow-[2px_2px_0_#000]">
              ¡COFRE DESBLOQUEADO!
            </p>
            <div className="flex justify-center mb-3">
              <GemReward kind={world.gem} size={84} spin />
            </div>
            <p className="font-body text-lg text-white">{world.reward}</p>
          </motion.div>
        )}
      </motion.div>

      <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        <PixelButton href={`/mundo/${world.slug}`} variant="dirt" size="md">
          ← Mundo
        </PixelButton>
        {next ? (
          <PixelButton
            href={`/mundo/${world.slug}/desafio/${next.id}`}
            variant="diamond"
            size="md"
          >
            Siguiente desafío →
          </PixelButton>
        ) : (
          <PixelButton href={`/`} variant="gold" size="md">
            Volver al mapa de mundos
          </PixelButton>
        )}
      </div>
    </article>
  );
}
