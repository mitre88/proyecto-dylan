"use client";

import { useEffect, useState } from "react";

const CLOUD_PRESETS = [
  { top: "8%", duration: 90, delay: 0, scale: 1 },
  { top: "20%", duration: 130, delay: 30, scale: 0.7 },
  { top: "32%", duration: 110, delay: 60, scale: 0.85 },
  { top: "12%", duration: 150, delay: 80, scale: 1.2 },
];

function PixelCloud({ scale = 1 }: { scale?: number }) {
  const u = 8 * scale; // unit
  return (
    <svg
      width={u * 14}
      height={u * 6}
      viewBox="0 0 14 6"
      shapeRendering="crispEdges"
    >
      <g fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="0.15">
        <rect x="2" y="2" width="3" height="2" />
        <rect x="3" y="1" width="2" height="2" />
        <rect x="5" y="0" width="3" height="2" />
        <rect x="7" y="2" width="4" height="2" />
        <rect x="6" y="3" width="6" height="2" />
        <rect x="4" y="3" width="2" height="2" />
        <rect x="9" y="1" width="2" height="2" />
      </g>
    </svg>
  );
}

export default function Skybox() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* sky gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #74D7FF 0%, #A8E5FF 55%, #C8F0FF 70%, #5DBB46 100%)",
        }}
      />
      {/* pixel sun */}
      <div
        className="absolute"
        style={{
          top: "8%",
          right: "8%",
          width: 56,
          height: 56,
          backgroundColor: "#FFD400",
          border: "3px solid #B98A00",
          boxShadow:
            "0 0 0 6px rgba(255, 212, 0, 0.25), 0 0 0 12px rgba(255, 212, 0, 0.12)",
        }}
      />
      {/* clouds */}
      {mounted &&
        CLOUD_PRESETS.map((c, i) => (
          <div
            key={i}
            className="cloud"
            style={{
              top: c.top,
              animationDuration: `${c.duration}s`,
              animationDelay: `-${c.delay}s`,
            }}
          >
            <PixelCloud scale={c.scale} />
          </div>
        ))}
      {/* ground silhouette at bottom */}
      <div
        className="absolute inset-x-0 bottom-0"
        style={{
          height: "20vh",
          background:
            "repeating-linear-gradient(0deg, #3F8A2E 0 8px, #5DBB46 8px 16px)",
          borderTop: "4px solid #1A1A1A",
        }}
      />
    </div>
  );
}
