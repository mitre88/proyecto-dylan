"use client";

import { useEffect, useState } from "react";

interface SparkleProps {
  trigger: number;
  count?: number;
  className?: string;
}

/** Confetti pixel — N small squares fly out when `trigger` changes. */
export default function Sparkle({ trigger, count = 14, className = "" }: SparkleProps) {
  const [bursts, setBursts] = useState<{ id: number; x: number; y: number; c: string }[]>([]);

  useEffect(() => {
    if (trigger === 0) return;
    const colors = ["#F8C300", "#4DD0E1", "#2ECC71", "#FFFFFF", "#D6243A"];
    const id = trigger;
    const next = Array.from({ length: count }).map((_, i) => ({
      id: id * 1000 + i,
      x: Math.cos((i / count) * Math.PI * 2) * (40 + Math.random() * 60),
      y: Math.sin((i / count) * Math.PI * 2) * (40 + Math.random() * 60),
      c: colors[Math.floor(Math.random() * colors.length)],
    }));
    setBursts(next);
    const t = setTimeout(() => setBursts([]), 1200);
    return () => clearTimeout(t);
  }, [trigger, count]);

  if (!bursts.length) return null;
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`}>
      {bursts.map((b) => (
        <span
          key={b.id}
          className="absolute left-1/2 top-1/2 animate-sparkle"
          style={{
            width: 8,
            height: 8,
            backgroundColor: b.c,
            border: "1px solid #000",
            transform: `translate(${b.x}px, ${b.y}px)`,
          }}
        />
      ))}
    </div>
  );
}
