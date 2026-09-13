"use client";

import { motion } from "framer-motion";
import { Rain } from "./Rain";
import { cinematicEase } from "@/lib/motion";

/**
 * Global living backdrop — sits fixed behind the whole page so scrolling never
 * feels flat. Layers, back to front: brand wash · faint brick coursing · slow
 * drifting cracks · a light veil of rain. Everything is very low-opacity and
 * pointer-events-none so it reads as atmosphere, never clutter.
 */
export function Backdrop() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Deep base so translucent sections have something rich to sit on */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(1200px 800px at 50% -10%, rgba(92,192,242,0.14), transparent 60%)," +
            "radial-gradient(900px 700px at 90% 20%, rgba(92,192,242,0.08), transparent 55%)," +
            "radial-gradient(900px 700px at 5% 85%, rgba(80,185,78,0.07), transparent 60%)," +
            "linear-gradient(180deg, #0A1B2E 0%, #0d2338 100%)",
        }}
      />

      {/* Brick coursing — subtle running-bond texture, masked to fade in/out */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(92,192,242,0.55) 1px, transparent 1px)," +
            "linear-gradient(90deg, rgba(92,192,242,0.55) 1px, transparent 1px)",
          backgroundSize: "84px 30px, 84px 30px",
          maskImage:
            "linear-gradient(180deg, transparent, black 20%, black 80%, transparent)",
          WebkitMaskImage:
            "linear-gradient(180deg, transparent, black 20%, black 80%, transparent)",
        }}
      />
      {/* Offset every other course to read as bricks, not a plain grid */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(92,192,242,0.55) 1px, transparent 1px)",
          backgroundSize: "84px 60px",
          backgroundPosition: "42px 30px",
          maskImage:
            "linear-gradient(180deg, transparent, black 20%, black 80%, transparent)",
          WebkitMaskImage:
            "linear-gradient(180deg, transparent, black 20%, black 80%, transparent)",
        }}
      />

      {/* Slow drifting cracks — draw in once, then hold */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.10]"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        {[
          "M120 -20 L108 90 L140 170 L104 280 L150 380",
          "M1320 60 L1300 160 L1338 250 L1296 360 L1332 470 L1300 590",
          "M40 620 L70 690 L36 760 L82 840",
        ].map((d, i) => (
          <motion.path
            key={i}
            d={d}
            stroke="#5CC0F2"
            strokeWidth="1"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 3.5, ease: cinematicEase, delay: 0.6 + i * 0.5 }}
          />
        ))}
      </svg>

      {/* Rain veil — light, continuous */}
      <Rain count={44} intensity={0.4} />
    </div>
  );
}
