"use client";

import { motion } from "framer-motion";
import type { GemKind } from "@/types";

const colors: Record<GemKind, { fill: string; light: string; border: string }> = {
  diamond:   { fill: "#4DD0E1", light: "#B5F2F8", border: "#26A4B5" },
  emerald:   { fill: "#2ECC71", light: "#82E5AB", border: "#1A8C4A" },
  gold:      { fill: "#F8C300", light: "#FFE36A", border: "#B98A00" },
  redstone:  { fill: "#D6243A", light: "#F08593", border: "#7C0E20" },
  iron:      { fill: "#C7C7C7", light: "#E8E8E8", border: "#8A8A8A" },
  lapis:     { fill: "#3B86FF", light: "#8FB8FF", border: "#1F5DCC" },
  amethyst:  { fill: "#9B59B6", light: "#C39BD3", border: "#5F2C72" },
  netherite: { fill: "#3A2F4F", light: "#5F4D7B", border: "#0E0817" },
};

interface GemRewardProps {
  kind: GemKind;
  size?: number;
  spin?: boolean;
  className?: string;
  label?: string;
}

export default function GemReward({
  kind,
  size = 64,
  spin,
  className = "",
  label,
}: GemRewardProps) {
  const c = colors[kind];
  return (
    <div
      className={`inline-flex flex-col items-center justify-center gap-2 ${className}`}
    >
      <motion.svg
        width={size}
        height={size}
        viewBox="0 0 16 16"
        shapeRendering="crispEdges"
        animate={spin ? { rotate: [0, 8, -8, 0], y: [0, -4, 0] } : undefined}
        transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
      >
        <g stroke={c.border} strokeWidth="0.4">
          <rect x="5" y="2" width="6" height="1" fill={c.light} />
          <rect x="3" y="3" width="10" height="1" fill={c.fill} />
          <rect x="2" y="4" width="12" height="2" fill={c.fill} />
          <rect x="3" y="6" width="10" height="3" fill={c.fill} />
          <rect x="4" y="9" width="8" height="2" fill={c.fill} />
          <rect x="5" y="11" width="6" height="1" fill={c.fill} />
          <rect x="6" y="12" width="4" height="1" fill={c.fill} />
          <rect x="7" y="13" width="2" height="1" fill={c.fill} />
          {/* highlight */}
          <rect x="5" y="3" width="2" height="1" fill={c.light} />
          <rect x="4" y="4" width="2" height="1" fill={c.light} />
          <rect x="3" y="5" width="1" height="2" fill={c.light} />
        </g>
      </motion.svg>
      {label && (
        <span className="font-display text-[8px] sm:text-[9px] text-white drop-shadow-[2px_2px_0_#000] uppercase">
          {label}
        </span>
      )}
    </div>
  );
}
