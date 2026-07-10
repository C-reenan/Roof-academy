"use client";

import { motion } from "framer-motion";
import { cinematicEase, fadeUp, inView, stagger } from "@/lib/motion";

const badges = [
  {
    title: "Fully Insured",
    sub: "Every job is fully covered — giving you complete peace of mind.",
  },
  {
    title: "30+ Years Experience",
    sub: "Over three decades of roofing expertise across Birmingham and the Midlands.",
  },
  {
    title: "Family-Run Business",
    sub: "Personal service, honest pricing, and care on every job we take on.",
  },
  {
    title: "Free No-Obligation Quotes",
    sub: "Transparent pricing with no surprises — we'll quote before we start.",
  },
];

function Tick({ delay = 0 }: { delay?: number }) {
  return (
    <svg
      width="44"
      height="44"
      viewBox="0 0 56 56"
      fill="none"
      className="shrink-0"
      aria-hidden
    >
      <motion.circle
        cx="28"
        cy="28"
        r="24"
        stroke="#B1C0DA"
        strokeWidth="2"
        fill="rgba(177,192,218,0.06)"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1, ease: cinematicEase, delay }}
      />
      <motion.path
        d="M16 28 L25 37 L40 20"
        stroke="#B1C0DA"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.9, ease: cinematicEase, delay: delay + 0.25 }}
      />
    </svg>
  );
}

export function Credentials() {
  return (
    <section
      id="credentials"
      className="relative isolate overflow-hidden py-32 md:py-40"
    >
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(160deg, rgba(41,52,68,1) 0%, rgba(27,35,48,1) 100%)",
        }}
      />
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 -z-10 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, #B1C0DA 0%, transparent 60%)" }}
      />

      <motion.div
        variants={stagger(0.08)}
        {...inView}
        className="mx-auto max-w-7xl px-6 lg:px-10"
      >
        <motion.p variants={fadeUp} className="eyebrow">
          Why homeowners choose us
        </motion.p>
        <motion.h2
          variants={fadeUp}
          className="display mt-6 max-w-4xl text-balance text-4xl leading-[1.04] sm:text-5xl md:text-[56px]"
        >
          Trusted, insured, experienced.
          <br />
          <span className="text-blue-light/80">Work that lasts.</span>
        </motion.h2>

        <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-2">
          {badges.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: 0.9,
                ease: cinematicEase,
                delay: 0.1 + i * 0.1,
              }}
              className="group relative flex items-center gap-6 overflow-hidden rounded-2xl border border-blue-light/[0.18] bg-white/[0.03] p-7 transition-colors hover:border-blue-light/[0.34] hover:bg-white/[0.05]"
            >
              <Tick delay={0.15 + i * 0.1} />
              <div>
                <h3 className="display text-xl md:text-2xl">{b.title}</h3>
                <p className="mt-1.5 text-[15px] text-steel">{b.sub}</p>
              </div>
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-8 bottom-0 h-px bg-gradient-to-r from-transparent via-blue-light/30 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
