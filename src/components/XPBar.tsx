"use client";

import { motion } from "framer-motion";

interface XPBarProps {
  xp: number;
  maxXP: number;
  label?: string;
  compact?: boolean;
}

export default function XPBar({ xp, maxXP, label, compact }: XPBarProps) {
  const pct = Math.min(100, (xp / Math.max(1, maxXP)) * 100);
  return (
    <div className={`w-full ${compact ? "" : "p-3"}`}>
      <div className="flex items-baseline justify-between mb-1 px-1">
        <span className="font-display text-[9px] sm:text-[10px] text-white drop-shadow-[2px_2px_0_#000]">
          {label ?? "XP"}
        </span>
        <span className="font-display text-[9px] sm:text-[10px] text-[#F8C300] drop-shadow-[2px_2px_0_#000]">
          {xp} / {maxXP}
        </span>
      </div>
      <div
        className="relative h-5 sm:h-6 bg-[#222] pixel-border-thin overflow-hidden"
        role="progressbar"
        aria-valuenow={xp}
        aria-valuemin={0}
        aria-valuemax={maxXP}
      >
        <motion.div
          className="absolute inset-y-0 left-0"
          style={{
            background:
              "repeating-linear-gradient(90deg, #5DBB46 0 24px, #3F8A2E 24px 26px)",
          }}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(255,255,255,0.25) 0 25%, transparent 25% 75%, rgba(0,0,0,0.25) 75% 100%)",
          }}
        />
      </div>
    </div>
  );
}
