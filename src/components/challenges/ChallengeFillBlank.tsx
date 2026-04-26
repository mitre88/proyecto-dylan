"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { FillBlankChallenge } from "@/types";
import PixelButton from "../PixelButton";
import Sparkle from "../Sparkle";

interface Props {
  challenge: FillBlankChallenge;
  onSolved: () => void;
  alreadyDone?: boolean;
}

function normalize(s: string) {
  return s.trim().toLowerCase();
}

export default function ChallengeFillBlank({
  challenge,
  onSolved,
  alreadyDone,
}: Props) {
  const [value, setValue] = useState("");
  const [tried, setTried] = useState(false);
  const [shake, setShake] = useState(0);
  const [burst, setBurst] = useState(0);

  const expected = challenge.answers.map(normalize);
  const ok = expected.includes(normalize(value));

  function check() {
    setTried(true);
    if (ok) {
      setBurst((b) => b + 1);
      onSolved();
    } else {
      setShake((s) => s + 1);
    }
  }

  // Render template by replacing ___ with an editable span
  const parts = challenge.template.split("___");

  return (
    <div className="relative">
      <p className="font-body text-lg sm:text-xl text-white mb-6 whitespace-pre-line drop-shadow-[2px_2px_0_#000]">
        {challenge.prompt}
      </p>
      <motion.div
        key={shake}
        animate={shake > 0 ? { x: [0, -10, 10, -8, 8, 0] } : undefined}
        transition={{ duration: 0.4 }}
        className="pixel-border bg-[#1A1A1A] text-[#5DBB46] p-4 font-body text-lg whitespace-pre-wrap break-words"
      >
        {parts.map((p, i) => (
          <span key={i}>
            <span>{p}</span>
            {i < parts.length - 1 && (
              <input
                type="text"
                aria-label="Llena el blanco"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && check()}
                className="bg-[#0E0E0E] border-2 border-[#F8C300] text-[#F8C300] px-2 py-1 mx-1 inline-block min-w-[3ch] focus:outline-none focus:border-[#FFD400]"
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
              />
            )}
          </span>
        ))}
      </motion.div>

      <div className="mt-6 flex items-center gap-3">
        <PixelButton variant="gold" size="md" onClick={check}>
          Comprobar
        </PixelButton>
        <span className="font-body text-white text-base">
          {ok && tried ? "✅ ¡Bien!" : tried ? "❌ no es eso" : ""}
        </span>
      </div>

      <Sparkle trigger={burst} />

      {ok && tried && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 pixel-border p-4 font-body text-base sm:text-lg bg-[#5DBB46] text-white"
        >
          {challenge.explanation}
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
