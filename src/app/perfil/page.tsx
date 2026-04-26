"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  TOTAL_CHALLENGES,
  TOTAL_LESSONS,
  TOTAL_XP,
  WORLDS,
} from "@/data/worlds";
import { useProgress } from "@/hooks/useProgress";
import DylanAvatar from "@/components/DylanAvatar";
import GemReward from "@/components/GemReward";
import PixelButton from "@/components/PixelButton";
import XPBar from "@/components/XPBar";

const COLORS = [
  { name: "Verde césped", value: "#5DBB46" },
  { name: "Azul agua", value: "#3B86FF" },
  { name: "Oro", value: "#F8C300" },
  { name: "Diamante", value: "#4DD0E1" },
  { name: "Redstone", value: "#D6243A" },
  { name: "Púrpura", value: "#9B59B6" },
  { name: "Naranja lava", value: "#FF6A1F" },
  { name: "Negro obsidiana", value: "#1A1A1A" },
];

export default function ProfilePage() {
  const { state, hydrated, setAvatar, reset } = useProgress();

  return (
    <div className="px-4 sm:px-8 py-6 sm:py-10 max-w-3xl mx-auto w-full">
      <Link
        href="/"
        className="font-display text-[9px] text-white drop-shadow-[2px_2px_0_#000] uppercase"
      >
        ← Mapa de mundos
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-4 pixel-border bg-[#F4E4BC] p-5 sm:p-7"
      >
        <h1 className="font-display text-sm sm:text-base text-[#1A1A1A] mb-4">
          🧱 Mi perfil
        </h1>

        <div className="flex flex-col sm:flex-row items-center gap-6">
          <DylanAvatar
            color={hydrated ? state.avatar.color : "#5DBB46"}
            mood="excited"
            size={120}
          />
          <div className="flex-1 w-full">
            <label className="block font-display text-[9px] text-[#1A1A1A] mb-1 uppercase">
              Tu nombre
            </label>
            <input
              type="text"
              value={hydrated ? state.avatar.name : "Dylan"}
              onChange={(e) => setAvatar({ name: e.target.value })}
              className="w-full pixel-border bg-white text-[#1A1A1A] px-3 py-2 font-body text-lg"
              maxLength={20}
            />

            <p className="font-display text-[9px] text-[#1A1A1A] mt-4 mb-2 uppercase">
              Color de tu camiseta
            </p>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
              {COLORS.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  onClick={() => setAvatar({ color: c.value })}
                  aria-label={c.name}
                  className={`aspect-square pixel-border-thin transition-transform hover:scale-110 ${
                    state.avatar.color === c.value
                      ? "ring-4 ring-[#F8C300]"
                      : ""
                  }`}
                  style={{ backgroundColor: c.value }}
                />
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats */}
      <section className="mt-6 pixel-border bg-[#1A1A1A] p-5">
        <h2 className="font-display text-[11px] text-white drop-shadow-[2px_2px_0_#000] mb-4 uppercase">
          📊 Tu progreso
        </h2>
        <XPBar
          xp={hydrated ? state.xp : 0}
          maxXP={TOTAL_XP + TOTAL_LESSONS * 25}
          label="XP TOTAL"
        />
        <div className="grid grid-cols-3 gap-4 mt-4 text-center">
          <Stat
            label="Lecciones"
            value={`${hydrated ? state.completedLessons.length : 0}/${TOTAL_LESSONS}`}
          />
          <Stat
            label="Desafíos"
            value={`${hydrated ? state.completedChallenges.length : 0}/${TOTAL_CHALLENGES}`}
          />
          <Stat
            label="Mundos"
            value={`${hydrated ? state.earnedGems.length : 0}/${WORLDS.length}`}
          />
        </div>
      </section>

      {/* Gems */}
      <section className="mt-6 pixel-border bg-[#F4E4BC] p-5 sm:p-6">
        <h2 className="font-display text-[11px] text-[#1A1A1A] mb-4 uppercase">
          💎 Cofre de gemas
        </h2>
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-4">
          {WORLDS.map((w) => {
            const earned =
              hydrated && state.earnedGems.includes(`${w.slug}-${w.gem}`);
            return (
              <div
                key={w.id}
                className={`pixel-border-thin p-3 text-center ${
                  earned ? "bg-[#1A1A1A]" : "bg-[#7C7C7C]"
                }`}
              >
                <GemReward
                  kind={earned ? w.gem : "iron"}
                  size={44}
                  spin={earned}
                />
                <p className="font-display text-[7px] sm:text-[8px] text-white mt-2 uppercase truncate">
                  {earned ? w.gem : "?"}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mt-6 pixel-border bg-[#D6243A] p-5">
        <h2 className="font-display text-[10px] text-white mb-2 uppercase">
          ⚠ Zona peligrosa
        </h2>
        <p className="font-body text-base text-white mb-4">
          Si reseteas, pierdes todo tu progreso. ¡Pero podrás volver a empezar!
        </p>
        <PixelButton
          variant="redstone"
          size="md"
          onClick={() => {
            if (
              typeof window !== "undefined" &&
              window.confirm(
                "¿Seguro que quieres borrar TODO tu progreso, Dylan?",
              )
            ) {
              reset();
            }
          }}
        >
          Resetear progreso
        </PixelButton>
      </section>

      <div className="mt-8 text-center">
        <PixelButton href="/" variant="grass" size="md">
          ← Volver al mapa
        </PixelButton>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="pixel-border-thin bg-[#5DBB46] p-3">
      <p className="font-display text-[8px] sm:text-[9px] text-white uppercase">
        {label}
      </p>
      <p className="font-display text-[12px] sm:text-[14px] text-white mt-1">
        {value}
      </p>
    </div>
  );
}
