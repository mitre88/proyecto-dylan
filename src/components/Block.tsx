import type { BlockVariant } from "@/types";

interface BlockProps {
  variant?: BlockVariant;
  size?: number;
  className?: string;
  /** Subtle floating animation. */
  float?: boolean;
  label?: string;
}

const palette: Record<
  BlockVariant,
  { top: string; side: string; front: string; pattern?: "dots" | "lines" | "stripes" }
> = {
  grass:    { top: "#5DBB46", side: "#3F8A2E", front: "#8B5A2B", pattern: "dots" },
  dirt:     { top: "#8B5A2B", side: "#6B3E1B", front: "#5C3A1A" },
  stone:    { top: "#9C9C9C", side: "#7C7C7C", front: "#5C5C5C", pattern: "dots" },
  diamond:  { top: "#7CE9F2", side: "#4DD0E1", front: "#26A4B5", pattern: "dots" },
  gold:     { top: "#FFD400", side: "#F8C300", front: "#B98A00", pattern: "dots" },
  redstone: { top: "#E83A4A", side: "#D6243A", front: "#9F0E20" },
  water:    { top: "#5BA0FF", side: "#3B86FF", front: "#1F5DCC" },
  lava:     { top: "#FF8B30", side: "#FF6A1F", front: "#C84500" },
  wood:     { top: "#A06A2D", side: "#6B3E1B", front: "#4A2A0F", pattern: "lines" },
  leaves:   { top: "#3FA53F", side: "#2E8B2E", front: "#1F5F1F", pattern: "dots" },
  sand:     { top: "#F2D88B", side: "#D6B85F", front: "#A88B3D" },
  ice:      { top: "#C9ECFF", side: "#9FD5F2", front: "#6BAFD2" },
  obsidian: { top: "#3A2F4F", side: "#241B33", front: "#0E0817" },
  emerald:  { top: "#3FE07A", side: "#2ECC71", front: "#1A8C4A" },
};

export default function Block({
  variant = "grass",
  size = 80,
  className = "",
  float,
  label,
}: BlockProps) {
  const c = palette[variant];

  // Patterns rendered with inline gradient as overlay
  const patternStyle: React.CSSProperties = c.pattern === "dots"
    ? {
        backgroundImage:
          "radial-gradient(rgba(0,0,0,0.18) 1px, transparent 1px), radial-gradient(rgba(255,255,255,0.18) 1px, transparent 1px)",
        backgroundSize: "6px 6px, 8px 8px",
        backgroundPosition: "0 0, 3px 3px",
      }
    : c.pattern === "lines"
    ? {
        backgroundImage:
          "repeating-linear-gradient(0deg, rgba(0,0,0,0.25) 0 2px, transparent 2px 8px)",
      }
    : {};

  return (
    <div
      className={`${className} ${float ? "animate-pixel-bounce" : ""} relative`}
      style={{ width: size, height: size, perspective: 600 }}
      aria-label={label ?? variant}
    >
      <div className="absolute inset-0" style={{ transformStyle: "preserve-3d" }}>
        {/* top face */}
        <div
          className="absolute inset-x-0 top-0 border-2 border-black"
          style={{
            height: size * 0.32,
            backgroundColor: c.top,
            transform: `translateY(-${size * 0.16}px) rotateX(60deg)`,
            transformOrigin: "bottom",
            ...patternStyle,
          }}
        />
        {/* front face */}
        <div
          className="absolute inset-0 border-2 border-black"
          style={{
            backgroundColor: c.front,
            ...(c.pattern === "lines" ? patternStyle : {}),
          }}
        />
        {/* side strip (right) */}
        <div
          className="absolute top-0 right-0 h-full border-2 border-black"
          style={{
            width: size * 0.18,
            backgroundColor: c.side,
            transform: "skewY(-30deg)",
            transformOrigin: "top",
          }}
        />
      </div>
      {label && (
        <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap font-display text-[8px] sm:text-[10px] text-white drop-shadow-[2px_2px_0_#000]">
          {label}
        </span>
      )}
    </div>
  );
}
