"use client";

import { useMemo } from "react";

type Drop = {
  left: number;
  delay: number;
  duration: number;
  length: number;
  opacity: number;
};

// Deterministic PRNG so SSR and client agree.
function mulberry32(seed: number) {
  let t = seed;
  return () => {
    t |= 0;
    t = (t + 0x6d2b79f5) | 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

export function Rain({
  count = 70,
  className = "",
  intensity = 1,
}: {
  count?: number;
  className?: string;
  intensity?: number;
}) {
  const drops = useMemo<Drop[]>(() => {
    const rand = mulberry32(1337);
    return Array.from({ length: count }, () => ({
      left: rand() * 100,
      delay: -rand() * 4,
      duration: 1.6 + rand() * 1.8,
      length: 18 + rand() * 36,
      opacity: (0.18 + rand() * 0.45) * intensity,
    }));
  }, [count, intensity]);

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden
    >
      {drops.map((d, i) => (
        <span
          key={i}
          className="absolute top-0 block w-px will-change-transform"
          style={{
            left: `${d.left}%`,
            height: `${d.length}px`,
            background:
              "linear-gradient(180deg, transparent, rgba(177,192,218,0.85))",
            transform: "rotate(8deg)",
            opacity: d.opacity,
            animation: `rainfall ${d.duration}s linear ${d.delay}s infinite`,
          }}
        />
      ))}
      <style>{`
        @keyframes rainfall {
          0% { transform: translate3d(0, -10%, 0) rotate(8deg); }
          100% { transform: translate3d(0, 120vh, 0) rotate(8deg); }
        }
      `}</style>
    </div>
  );
}
