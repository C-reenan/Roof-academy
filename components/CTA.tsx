"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import { useScroll, useTransform } from "framer-motion";
import { cinematicEase, fadeUp, inView, stagger } from "@/lib/motion";

export function CTA() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const glow = useTransform(scrollYProgress, [0.1, 0.6, 1], [0.15, 0.55, 0.25]);

  return (
    <section
      ref={ref}
      id="contact"
      className="relative isolate overflow-hidden py-32 md:py-44"
    >
      <div className="absolute inset-0 -z-10 bg-navy-deep" />
      <motion.div
        style={{ opacity: glow }}
        aria-hidden
        className="absolute left-1/2 top-1/2 -z-10 h-[900px] w-[1400px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
      >
        <div
          className="h-full w-full"
          style={{
            background:
              "radial-gradient(ellipse, rgba(92,192,242,0.45) 0%, transparent 65%)",
          }}
        />
      </motion.div>

      {/* Faint apex echo */}
      <svg
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-12 -z-10 -translate-x-1/2 opacity-30"
        width="1400"
        height="240"
        viewBox="0 0 1400 240"
        fill="none"
      >
        <motion.path
          d="M 80 220 L 700 30 L 1320 220"
          stroke="#5CC0F2"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 2, ease: cinematicEase }}
        />
      </svg>

      <motion.div
        variants={stagger(0.1)}
        {...inView}
        className="relative mx-auto max-w-4xl px-6 text-center lg:px-10"
      >
        <motion.p variants={fadeUp} className="eyebrow">
          Start a project
        </motion.p>
        <motion.h2
          variants={fadeUp}
          className="display mt-8 text-balance text-5xl leading-[1.02] sm:text-6xl md:text-[80px]"
        >
          Get a no-obligation
          <br />
          <span className="bg-gradient-to-b from-white to-blue-light bg-clip-text text-transparent">
            quote today.
          </span>
        </motion.h2>
        <motion.p
          variants={fadeUp}
          className="mx-auto mt-8 max-w-xl text-balance text-lg text-steel"
        >
          Send us your specification, plans, or simply the address. We'll
          respond within one working day with a free survey slot.
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="mt-12 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#quote"
            className="cta-glow group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-white px-8 py-4 text-[15px] font-semibold text-navy-deep transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02]"
          >
            <span className="relative z-10">Request a free quote</span>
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
            href="tel:+447368460568"
            className="inline-flex items-center gap-2 rounded-full border border-blue-light/30 bg-white/[0.04] px-8 py-4 text-[15px] font-medium text-accent transition-colors hover:border-blue-light/60 hover:bg-white/[0.08]"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.37 1.91.72 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.9.35 1.85.59 2.81.72A2 2 0 0122 16.92z"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            07368 460 568
          </a>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="mx-auto mt-20 grid max-w-3xl grid-cols-1 gap-8 border-t border-blue-light/[0.14] pt-12 text-left sm:grid-cols-3"
        >
          {[
            { label: "Call", value: "07368 460 568" },
            { label: "Email", value: "roofingacademy@gmail.com" },
            { label: "Hours", value: "Mon–Fri, 8am–4:30pm" },
          ].map((c) => (
            <div key={c.label}>
              <div className="text-[11px] font-semibold uppercase tracking-[0.32em] text-steel">
                {c.label}
              </div>
              <div className="display mt-3 text-base text-accent md:text-lg">
                {c.value}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
