"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { cinematicEase, fadeUp, inView, stagger } from "@/lib/motion";

const base = "https://roofacademyltd.co.uk/wp-content/uploads/2026/02/";

// Repairs shown as before/after pairs
const repairPairs = [
  {
    label: "Flat Roof Repair",
    before: { src: base + "image_10.webp" },
    after:  { src: base + "image_11.webp" },
  },
  {
    label: "Roof Leak Fix",
    before: { src: base + "image_12.webp" },
    after:  { src: base + "image_38.webp" },
  },
  {
    label: "General Roofing Repair",
    before: { src: base + "image_55.webp" },
    after:  { src: base + "image_59.webp" },
  },
];

// Installations with descriptive labels
const installations = [
  { src: base + "image_86.webp", label: "New Flat Roof",         location: "Birmingham" },
  { src: base + "image_87.webp", label: "GRP Fibreglass Roof",   location: "Sutton Coldfield" },
  { src: base + "image_88.webp", label: "Full Re-Roof",           location: "Lichfield" },
  { src: base + "image_90.webp", label: "Pitched Roof Install",   location: "Castle Bromwich" },
  { src: base + "image_49.webp", label: "Slate Tile Roof",        location: "Stechford" },
  { src: base + "image_71.webp", label: "Rubber Flat Roof",       location: "Water Orton" },
  { src: base + "image_72.webp", label: "New Roof Installation",  location: "Birmingham" },
  { src: base + "image_73.webp", label: "Fascias & Guttering",    location: "Sutton Coldfield" },
  { src: base + "image_78.webp", label: "Chimney Rebuild",        location: "Birmingham" },
  { src: base + "image_51.webp", label: "Leadwork & Flashing",    location: "Lichfield" },
  { src: base + "image_44.webp", label: "Tiled Roof Install",     location: "Castle Bromwich" },
  { src: base + "image_42.webp", label: "Flat Roof System",       location: "Birmingham" },
  { src: base + "image_1.webp",  label: "Full Re-Roof",           location: "Stechford" },
  { src: base + "image_2.webp",  label: "New Pitched Roof",       location: "Water Orton" },
  { src: base + "image_3.webp",  label: "Roof Replacement",       location: "Birmingham" },
  { src: base + "image_6.webp",  label: "GRP Flat Roof",          location: "Sutton Coldfield" },
];

type Tab = "installations" | "before-after";

function BeforeAfterPair({ pair, onClick }: { pair: typeof repairPairs[0]; onClick: (src: string) => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: cinematicEase }}
      className="rounded-2xl border border-blue-light/[0.14] bg-white/[0.03] overflow-hidden"
    >
      {/* Job label */}
      <div className="px-5 py-3 border-b border-blue-light/[0.10]">
        <p className="text-sm font-semibold text-white tracking-wide">{pair.label}</p>
      </div>

      <div className="grid grid-cols-2 gap-px bg-blue-light/[0.08]">
        {/* Before */}
        <button
          onClick={() => onClick(pair.before.src)}
          className="group relative aspect-[4/3] overflow-hidden bg-navy-deep"
        >
          <img
            src={pair.before.src}
            alt={`${pair.label} — before`}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 brightness-75"
            loading="lazy"
          />
          {/* Label */}
          <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-red-600/90 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white shadow-lg backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
            Before
          </div>
          <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </div>
        </button>

        {/* After */}
        <button
          onClick={() => onClick(pair.after.src)}
          className="group relative aspect-[4/3] overflow-hidden bg-navy-deep"
        >
          <img
            src={pair.after.src}
            alt={`${pair.label} — after`}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
          {/* Label */}
          <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-emerald-600/90 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white shadow-lg backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
            After
          </div>
          <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </div>
        </button>
      </div>
    </motion.div>
  );
}

export function Gallery() {
  const [tab, setTab] = useState<Tab>("installations");
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <section id="gallery" className="relative isolate overflow-hidden py-32 md:py-40">
      <div className="absolute inset-0 -z-10" style={{ background: "linear-gradient(180deg, rgba(41,52,68,1) 0%, rgba(27,35,48,1) 100%)" }} />

      <motion.div variants={stagger(0.08)} {...inView} className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.p variants={fadeUp} className="eyebrow">Our work</motion.p>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <motion.h2
            variants={fadeUp}
            className="display mt-6 max-w-2xl text-balance text-4xl leading-[1.04] sm:text-5xl md:text-[56px]"
          >
            Jobs completed across
            <br />
            <span className="text-blue-light/80">Birmingham & beyond.</span>
          </motion.h2>

          {/* Tabs */}
          <motion.div variants={fadeUp} className="flex gap-2 rounded-xl border border-blue-light/[0.16] bg-white/[0.03] p-1">
            <button
              onClick={() => setTab("installations")}
              className={`rounded-lg px-4 py-2 text-[13px] font-medium transition-all ${tab === "installations" ? "bg-blue-light/20 text-white" : "text-steel hover:text-white"}`}
            >
              Installations
            </button>
            <button
              onClick={() => setTab("before-after")}
              className={`rounded-lg px-4 py-2 text-[13px] font-medium transition-all ${tab === "before-after" ? "bg-blue-light/20 text-white" : "text-steel hover:text-white"}`}
            >
              Before & After
            </button>
          </motion.div>
        </div>

        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: cinematicEase }}
          className="mt-12"
        >
          {tab === "before-after" ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {repairPairs.map((pair) => (
                <BeforeAfterPair key={pair.label} pair={pair} onClick={setLightbox} />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {installations.map((p, i) => (
                <motion.button
                  key={p.src}
                  initial={{ opacity: 0, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, ease: cinematicEase, delay: i * 0.03 }}
                  onClick={() => setLightbox(p.src)}
                  className="group relative aspect-square overflow-hidden rounded-xl border border-blue-light/[0.12] bg-white/[0.03]"
                >
                  <img
                    src={p.src}
                    alt={p.label}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="absolute inset-x-0 bottom-0 translate-y-2 p-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <p className="text-[13px] font-semibold text-white leading-tight">{p.label}</p>
                    <p className="text-[11px] text-blue-light/80 mt-0.5">{p.location}</p>
                  </div>
                </motion.button>
              ))}
            </div>
          )}
        </motion.div>
      </motion.div>

      {/* Lightbox */}
      {lightbox && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute right-6 top-6 text-white/60 hover:text-white"
            aria-label="Close"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
          <motion.img
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            src={lightbox}
            alt="Job photo"
            className="max-h-[90vh] max-w-[90vw] rounded-2xl object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </motion.div>
      )}
    </section>
  );
}
