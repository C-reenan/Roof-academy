"use client";

import { motion } from "framer-motion";
import { cinematicEase, fadeUp, inView, stagger } from "@/lib/motion";

const projects = [
  { name: "Flat Roof Replacement", place: "Sutton Coldfield", year: "2025" },
  { name: "Full Re-Roof — Slate Tiles", place: "Lichfield", year: "2025" },
  { name: "GRP Fibreglass Flat Roof", place: "Castle Bromwich", year: "2024" },
  { name: "Chimney Rebuild & Leadwork", place: "Stechford", year: "2024" },
  { name: "Fascias, Soffits & Guttering", place: "Water Orton", year: "2024" },
  { name: "Commercial Roof Repair", place: "Birmingham City Centre", year: "Ongoing" },
];

export function Projects() {
  return (
    <section
      id="projects"
      className="relative isolate overflow-hidden py-32 md:py-40"
    >
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(180deg, rgba(27,35,48,1) 0%, rgba(41,52,68,1) 100%)",
        }}
      />

      <motion.div
        variants={stagger(0.08)}
        {...inView}
        className="mx-auto max-w-7xl px-6 lg:px-10"
      >
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <motion.p variants={fadeUp} className="eyebrow">
              Track record
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="display mt-6 max-w-3xl text-balance text-4xl leading-[1.04] sm:text-5xl md:text-[56px]"
            >
              Recent jobs across
              <br />
              <span className="text-blue-light/80">Birmingham & the Midlands.</span>
            </motion.h2>
          </div>
          <motion.div variants={fadeUp} className="text-sm text-steel">
            <span className="display text-2xl text-blue-light">5.0★</span>
            <div className="mt-1 uppercase tracking-[0.2em]">25 reviews</div>
          </motion.div>
        </div>

        <ul className="mt-16 divide-y divide-blue-light/[0.14] border-y border-blue-light/[0.14]">
          {projects.map((p, i) => (
            <motion.li
              key={p.name}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{
                duration: 0.9,
                ease: cinematicEase,
                delay: 0.1 + i * 0.07,
              }}
              className="group relative"
            >
              <a
                href="#contact"
                className="flex items-center gap-6 py-7 transition-colors"
              >
                <span className="display w-14 shrink-0 text-sm text-steel">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  aria-hidden
                  className="h-2.5 w-2.5 shrink-0 rounded-full bg-blue-light transition-transform duration-500 group-hover:scale-150"
                />
                <span className="display flex-1 text-2xl md:text-[32px]">
                  {p.name}
                </span>
                <span className="hidden text-sm text-steel md:block">
                  {p.place}
                </span>
                <span className="hidden w-20 text-right text-sm text-steel md:block">
                  {p.year}
                </span>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  className="shrink-0 text-blue-light/60 transition-transform duration-500 group-hover:translate-x-2 group-hover:text-white"
                  aria-hidden
                >
                  <path
                    d="M4 9h10m0 0l-4-4m4 4l-4 4"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-blue-light/60 transition-transform duration-700 group-hover:scale-x-100"
              />
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}
