"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { PredictChallenge } from "@/types";
import PixelButton from "../PixelButton";
import CodeTerminal from "../CodeTerminal";
import Sparkle from "../Sparkle";

interface Props {
  challenge: PredictChallenge;
  onSolved: () => void;
  alreadyDone?: boolean;
}

export default function ChallengePredict({
  challenge,
  onSolved,
  alreadyDone,
}: Props) {
  const [picked, setPicked] = useState<number | null>(null);
  const [shake, setShake] = useState(0);
  const [burst, setBurst] = useState(0);
  const correct = picked === challenge.correct;

  function pick(i: number) {
    if (picked !== null && correct) return;
    setPicked(i);
    if (i === challenge.correct) {
      setBurst((b) => b + 1);
      onSolved();
    } else {
      setShake((s) => s + 1);
    }
  }

  return (
    <div className="relative">
      <p className="font-body text-lg sm:text-xl text-white mb-4 whitespace-pre-line drop-shadow-[2px_2px_0_#000]">
        {challenge.prompt}
      </p>
      <CodeTerminal language={challenge.language} code={challenge.code} />

      <motion.div
        key={shake}
        animate={shake > 0 ? { x: [0, -10, 10, -8, 8, 0] } : undefined}
        transition={{ duration: 0.4 }}
        className="grid gap-3 sm:gap-4 sm:grid-cols-2 mt-6"
      >
        {challenge.options.map((opt, i) => {
          const state =
            picked === i
              ? i === challenge.correct
                ? "correct"
                : "wrong"
              : "idle";
          const variant =
            state === "correct" ? "grass" : state === "wrong" ? "redstone" : "stone";
          return (
            <PixelButton
              key={i}
              variant={variant}
              size="md"
              fullWidth
              onClick={() => pick(i)}
              disabled={picked !== null && correct}
              className="text-left justify-start"
            >
              <span className="text-[10px] sm:text-[11px] text-left whitespace-normal">
                {String.fromCharCode(65 + i)}. {opt}
              </span>
            </PixelButton>
          );
        })}
      </motion.div>

      <Sparkle trigger={burst} />

      {picked !== null && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`mt-6 pixel-border p-4 font-body text-base sm:text-lg ${
            correct ? "bg-[#5DBB46] text-white" : "bg-[#D6243A] text-white"
          }`}
        >
          {correct ? "✅ ¡Correcto! " : "❌ Casi. "}
          {correct && <span className="block mt-1">{challenge.explanation}</span>}
        </motion.div>
      )}

      {alreadyDone && (
        <p className="mt-4 font-display text-[9px] text-[#F8C300] drop-shadow-[2px_2px_0_#000]">
          ★ Ya completaste este desafío
        </p>
      )}
    </div>
  );
}
