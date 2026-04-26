"use client";

interface DylanAvatarProps {
  color?: string;
  size?: number;
  /** idle | happy | excited | thinking */
  mood?: "idle" | "happy" | "excited" | "thinking";
  className?: string;
}

/**
 * Voxel/pixel avatar built with pure CSS divs.
 * Cabeza bloque + ojos + sonrisa.
 */
export default function DylanAvatar({
  color = "#5DBB46",
  size = 96,
  mood = "idle",
  className = "",
}: DylanAvatarProps) {
  const skin = "#F1C089";
  const hair = "#3A2618";

  const eyes =
    mood === "thinking" ? "left" : mood === "excited" ? "wide" : "normal";
  const mouth = mood === "happy" || mood === "excited" ? "smile" : "neutral";

  return (
    <div
      className={`relative inline-block animate-pixel-bounce ${className}`}
      style={{ width: size, height: size * 1.4 }}
      aria-label="Avatar de Dylan"
    >
      {/* head */}
      <div
        className="absolute left-1/2 -translate-x-1/2"
        style={{
          top: 0,
          width: size,
          height: size,
          backgroundColor: skin,
          border: "2px solid #000",
          boxShadow: "inset 0 -8px 0 0 rgba(0,0,0,0.18)",
        }}
      >
        {/* hair top */}
        <div
          className="absolute left-0 right-0 top-0"
          style={{
            height: size * 0.22,
            backgroundColor: hair,
            borderBottom: "2px solid #000",
          }}
        />
        {/* eyes */}
        <div
          className="absolute"
          style={{
            top: size * 0.42,
            left: eyes === "left" ? size * 0.22 : size * 0.22,
            width: size * 0.14,
            height: eyes === "wide" ? size * 0.18 : size * 0.12,
            backgroundColor: "#1A1A1A",
          }}
        />
        <div
          className="absolute animate-pixel-blink"
          style={{
            top: size * 0.42,
            left: eyes === "left" ? size * 0.42 : size * 0.62,
            width: size * 0.14,
            height: eyes === "wide" ? size * 0.18 : size * 0.12,
            backgroundColor: "#1A1A1A",
          }}
        />
        {/* mouth */}
        {mouth === "smile" ? (
          <>
            <div
              className="absolute"
              style={{
                top: size * 0.7,
                left: size * 0.32,
                width: size * 0.36,
                height: size * 0.06,
                backgroundColor: "#1A1A1A",
              }}
            />
            <div
              className="absolute"
              style={{
                top: size * 0.76,
                left: size * 0.36,
                width: size * 0.28,
                height: size * 0.05,
                backgroundColor: "#E04A55",
              }}
            />
          </>
        ) : (
          <div
            className="absolute"
            style={{
              top: size * 0.74,
              left: size * 0.36,
              width: size * 0.28,
              height: size * 0.05,
              backgroundColor: "#1A1A1A",
            }}
          />
        )}
      </div>
      {/* body (shirt) */}
      <div
        className="absolute left-1/2 -translate-x-1/2"
        style={{
          top: size * 0.95,
          width: size * 0.9,
          height: size * 0.45,
          backgroundColor: color,
          border: "2px solid #000",
          boxShadow: "inset 0 -6px 0 0 rgba(0,0,0,0.22)",
        }}
      />
      {/* arms */}
      <div
        className="absolute"
        style={{
          top: size * 0.95,
          left: size * 0.04,
          width: size * 0.18,
          height: size * 0.45,
          backgroundColor: color,
          border: "2px solid #000",
          filter: "brightness(0.85)",
        }}
      />
      <div
        className="absolute"
        style={{
          top: size * 0.95,
          right: size * 0.04,
          width: size * 0.18,
          height: size * 0.45,
          backgroundColor: color,
          border: "2px solid #000",
          filter: "brightness(0.85)",
        }}
      />
    </div>
  );
}
