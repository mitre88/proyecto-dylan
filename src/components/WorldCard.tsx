"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { World } from "@/types";
import Block from "./Block";

interface WorldCardProps {
  world: World;
  /** 0 to 1 */
  progress: number;
  earnedGem: boolean;
  index: number;
}

export default function WorldCard({
  world,
  progress,
  earnedGem,
  index,
}: WorldCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ y: -6, rotate: -1 }}
      className="relative"
    >
      <Link
        href={`/mundo/${world.slug}`}
        className="block pixel-border pixel-shadow-lg bg-[#F4E4BC] no-underline"
      >
        <div className="relative h-32 sm:h-36 overflow-hidden border-b-2 border-black bg-[#74D7FF]">
          {/* biome backdrop */}
          <BiomeBackdrop world={world} />
          <div className="absolute bottom-2 left-3">
            <Block variant={world.block} size={56} float />
          </div>
          <div className="absolute top-2 right-2 font-display text-[9px] sm:text-[10px] text-white drop-shadow-[2px_2px_0_#000] bg-black/40 px-2 py-1">
            {String(world.id).padStart(2, "0")}
          </div>
          {earnedGem && (
            <div className="absolute top-2 left-2 font-display text-[9px] text-[#F8C300] drop-shadow-[2px_2px_0_#000]">
              ★ Conquistado
            </div>
          )}
        </div>
        <div className="p-3 sm:p-4">
          <h3 className="font-display text-[11px] sm:text-[13px] leading-relaxed text-[#1A1A1A] mb-1">
            {world.name}
          </h3>
          <p className="font-body text-base sm:text-lg text-[#3A2618] mb-3 line-clamp-2">
            {world.tagline}
          </p>
          {/* mini progress */}
          <div className="h-3 bg-[#222] pixel-border-thin overflow-hidden">
            <div
              className="h-full"
              style={{
                width: `${Math.round(progress * 100)}%`,
                background:
                  "repeating-linear-gradient(90deg, #5DBB46 0 14px, #3F8A2E 14px 16px)",
              }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between font-body text-sm text-[#3A2618]">
            <span>{world.lessons.length} lecciones</span>
            <span>{world.challenges.length} desafíos</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

function BiomeBackdrop({ world }: { world: World }) {
  const map: Record<World["biome"], string> = {
    plains:
      "linear-gradient(180deg, #74D7FF 0%, #A8E5FF 60%, #5DBB46 100%)",
    forest:
      "linear-gradient(180deg, #74D7FF 0%, #B4E58A 50%, #2E8B2E 100%)",
    desert:
      "linear-gradient(180deg, #FFD992 0%, #F2D88B 60%, #D6B85F 100%)",
    jungle:
      "linear-gradient(180deg, #80D060 0%, #3FA53F 60%, #1F5F1F 100%)",
    ocean:
      "linear-gradient(180deg, #74D7FF 0%, #3B86FF 60%, #1F5DCC 100%)",
    village:
      "linear-gradient(180deg, #FFE6A0 0%, #E0B070 60%, #8B5A2B 100%)",
    snow:
      "linear-gradient(180deg, #E8F8FF 0%, #B5DDF2 60%, #7CB1D5 100%)",
    mountain:
      "linear-gradient(180deg, #B0B7C0 0%, #7C7C7C 60%, #4A4A4A 100%)",
    nether:
      "linear-gradient(180deg, #4F0E0E 0%, #8B1F1F 60%, #FF6A1F 100%)",
    end:
      "linear-gradient(180deg, #2F0A4F 0%, #4A1A6A 60%, #F2D88B 100%)",
  };
  return (
    <div
      className="absolute inset-0"
      style={{ background: map[world.biome] }}
    />
  );
}
