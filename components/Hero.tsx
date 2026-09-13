"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Rain } from "./Rain";
import { cinematicEase } from "@/lib/motion";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Subtle parallax — barely perceptible, the Tesla way.
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const rainOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-28 md:pt-20"
    >
      {/* Atmosphere */}
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 90% 60% at 50% 30%, rgba(22,52,80,0.95) 0%, rgba(15,40,62,1) 65%)",
          }}
        />
        <div className="absolute inset-0 grid-bg opacity-70" />
        <motion.div style={{ opacity: rainOpacity }} className="absolute inset-0">
          <Rain count={80} />
        </motion.div>
        <div
          className="absolute inset-x-0 bottom-0 h-48"
          style={{
            background:
              "linear-gradient(180deg, transparent, rgba(15,40,62,1))",
          }}
        />
      </div>

      {/* Roof apex SVG — animated draw */}
      <motion.svg
        style={{ y, opacity: fade }}
        className="pointer-events-none absolute left-1/2 top-[18%] -z-10 -translate-x-1/2"
        width="1200"
        height="320"
        viewBox="0 0 1200 320"
        fill="none"
        aria-hidden
      >
        <motion.path
          d="M 100 280 L 600 60 L 1100 280"
          stroke="#5CC0F2"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.55 }}
          transition={{ duration: 1.8, ease: cinematicEase, delay: 0.2 }}
        />
        <motion.path
          d="M 200 280 L 600 110 L 1000 280"
          stroke="#5CC0F2"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.18 }}
          transition={{ duration: 1.8, ease: cinematicEase, delay: 0.45 }}
        />
      </motion.svg>

      {/* Copy */}
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [0, 60]), opacity: fade }}
        className="relative mx-auto w-full max-w-7xl px-6 lg:px-10"
      >
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: cinematicEase, delay: 0.6 }}
          className="eyebrow"
        >
          Professional Roofing — Birmingham & Surrounding Areas
        </motion.p>

        <h1 className="display mt-6 max-w-5xl text-balance text-[12vw] leading-[0.98] sm:text-7xl md:text-[88px] lg:text-[112px]">
          {["High quality roofing,", "done right."].map((line, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1.1,
                ease: cinematicEase,
                delay: 0.85 + i * 0.18,
              }}
              className="block"
            >
              {line}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: cinematicEase, delay: 1.25 }}
          className="mt-8 max-w-2xl text-balance text-lg text-steel md:text-xl"
        >
          Family-run roofers based in Birmingham with over 30 years of experience. Residential and commercial — no job too big or too small.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: cinematicEase, delay: 1.5 }}
          className="mt-12 flex flex-wrap items-center gap-4"
        >
          <a
            href="#quote"
            className="cta-glow group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-white px-8 py-4 text-[15px] font-semibold text-navy-deep transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02]"
          >
            <span className="relative z-10">Get a free quote</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              className="relative z-10 transition-transform group-hover:translate-x-1"
              aria-hidden
            >
              <path
                d="M2 7h10m0 0L8 3m4 4L8 11"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span
              aria-hidden
              className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full"
            />
          </a>
          <a
            href="#services"
            className="inline-flex items-center gap-2 rounded-full border border-blue-light/25 bg-white/[0.03] px-7 py-3.5 text-[15px] font-medium text-accent transition-colors hover:border-blue-light/50 hover:bg-white/[0.06]"
          >
            See our services
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease: cinematicEase, delay: 1.8 }}
          className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-3 text-[13px] text-steel"
        >
          {[
            "Fully Insured",
            "30+ Years Experience",
            "Family-Run Business",
            "Free No-Obligation Quotes",
          ].map((b) => (
            <span key={b} className="inline-flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-blue-light/70" />
              {b}
            </span>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.55 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        aria-hidden
      >
        <div className="flex h-9 w-5 items-start justify-center rounded-full border border-blue-light/40">
          <motion.span
            animate={{ y: [4, 14, 4] }}
            transition={{ duration: 1.8, ease: "easeInOut", repeat: Infinity }}
            className="mt-1 h-1.5 w-px bg-blue-light/80"
          />
        </div>
      </motion.div>
    </section>
  );
}
