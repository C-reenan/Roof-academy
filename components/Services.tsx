"use client";

import { motion } from "framer-motion";
import { cinematicEase, fadeUp, inView, stagger } from "@/lib/motion";

const stroke = "#B1C0DA";
const fireStroke = "#d97706";

const services = [
  {
    title: "Flat Roofing",
    blurb: "Felt, GRP fibreglass, and rubber flat roofs — fully installed and guaranteed.",
    theme: "flatroof" as const,
    icon: () => (
      <svg width="36" height="36" viewBox="0 0 64 64" fill="none">
        <rect x="8" y="30" width="48" height="6" stroke={stroke} strokeWidth="2.5" rx="1.5" />
        <rect x="8" y="24" width="48" height="6" stroke={stroke} strokeWidth="2.5" rx="1.5" />
        <path d="M8 30 L8 52" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
        <path d="M56 30 L56 52" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
        <path d="M4 52 L60 52" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="32" cy="27" r="3" stroke={stroke} strokeWidth="2" />
      </svg>
    ),
  },
  {
    title: "Pitched Roofing",
    blurb: "Slate, tile, and new roof installations built to last on any home.",
    theme: "pitched" as const,
    icon: () => (
      <svg width="36" height="36" viewBox="0 0 64 64" fill="none">
        <path d="M8 40 L32 14 L56 40" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14 40 L14 52 L50 52 L50 40" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Roof Repairs",
    blurb: "Fast, reliable repairs to stop leaks and prevent costly damage.",
    theme: "repair" as const,
    icon: () => (
      <svg width="36" height="36" viewBox="0 0 64 64" fill="none">
        <path d="M10 34 L32 12 L54 34" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M26 54 L26 38 L38 38 L38 54" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M20 54 H44" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Chimney Repairs",
    blurb: "Repointing, rebuilding, and leadwork — watertight from top to bottom.",
    theme: "chimney" as const,
    icon: () => (
      <svg width="36" height="36" viewBox="0 0 64 64" fill="none">
        <rect x="22" y="10" width="20" height="32" stroke={stroke} strokeWidth="2.5" rx="2" />
        <path d="M14 42 L50 42" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
        <path d="M10 50 L54 50" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
        <path d="M28 10 L28 4 M36 10 L36 4" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Fascias, Soffits & Guttering",
    blurb: "Clean, weather-tight edges and drainage — the finishing details done right.",
    theme: "fascias" as const,
    icon: () => (
      <svg width="36" height="36" viewBox="0 0 64 64" fill="none">
        <path d="M8 20 H56" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
        <rect x="8" y="24" width="48" height="8" stroke={stroke} strokeWidth="2.5" rx="1" />
        <path d="M16 32 L16 50 Q16 52 18 52 L46 52 Q48 52 48 50 L48 32" stroke={stroke} strokeWidth="2.5" fill="none" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Leadwork",
    blurb: "Precision leadwork for flashings, valleys, and waterproof detailing.",
    theme: "leadwork" as const,
    icon: () => (
      <svg width="36" height="36" viewBox="0 0 64 64" fill="none">
        <path d="M8 44 Q20 30 32 38 Q44 46 56 32" stroke={stroke} strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M8 52 Q20 38 32 46 Q44 54 56 40" stroke={stroke} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
];

const drips = [
  { left: "10%", delay: "0s",    dur: "3.2s", w: 10 },
  { left: "26%", delay: "0.8s",  dur: "2.8s", w: 14 },
  { left: "44%", delay: "0.3s",  dur: "3.6s", w: 12 },
  { left: "61%", delay: "1.1s",  dur: "3.0s", w: 16 },
  { left: "78%", delay: "0.5s",  dur: "2.6s", w: 11 },
  { left: "91%", delay: "1.4s",  dur: "3.4s", w: 9  },
];

// Hot melt bitumen colours — molten black tar with heat glow
const bitumenStem   = "linear-gradient(180deg, #1a0e00 0%, #2e1a00 40%, #3d2200 100%)";
const bitumenBlob   = "radial-gradient(circle at 40% 35%, #5c3a00 0%, #2a1500 50%, #0d0700 100%)";
const bitumenGlow1  = "radial-gradient(ellipse 80% 60% at 50% 110%, rgba(60,30,0,0.35) 0%, transparent 70%)";
const bitumenGlow2  = "radial-gradient(ellipse 100% 80% at 50% 115%, rgba(80,40,0,0.45) 0%, rgba(40,20,0,0.2) 50%, transparent 75%)";
const bitumenBorder = "rgba(80,45,0,0.6)";
const bitumenShimmer = "via-amber-900/50";

function FireCard({ s }: { s: (typeof services)[0] }) {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.4, ease: cinematicEase }}
      className="group relative overflow-hidden rounded-2xl border border-amber-900/30 bg-white/[0.03] p-7"
      style={{ transition: "border-color 0.4s, background 0.4s" }}
    >
      {/* base tar warmth */}
      <div aria-hidden className="pointer-events-none absolute inset-0 rounded-2xl" style={{ background: bitumenGlow1, transition: "opacity 0.4s" }} />

      {/* hover: deep bitumen heat glow */}
      <div aria-hidden className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100" style={{ background: bitumenGlow2, transition: "opacity 0.5s" }} />

      {/* hover: border */}
      <div aria-hidden className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100" style={{ boxShadow: `inset 0 0 0 1px ${bitumenBorder}, 0 0 28px rgba(60,30,0,0.3)`, transition: "opacity 0.5s" }} />

      {/* bitumen drips from top */}
      <div aria-hidden className="pointer-events-none absolute top-0 inset-x-0 h-full opacity-0 group-hover:opacity-100" style={{ transition: "opacity 0.6s" }}>
        {drips.map((d, i) => (
          <span key={i} style={{ position: "absolute", top: 0, left: d.left, width: d.w, animationName: "meltDrip", animationDuration: d.dur, animationDelay: d.delay, animationIterationCount: "infinite", animationTimingFunction: "cubic-bezier(0.4, 0, 0.8, 0.6)", display: "flex", flexDirection: "column", alignItems: "center" }}>
            <span style={{ display: "block", width: d.w * 0.45, flex: 1, minHeight: 0, background: bitumenStem, borderRadius: "0 0 2px 2px" }} />
            <span style={{ display: "block", width: d.w * 1.4, height: d.w * 1.4, borderRadius: "50%", background: bitumenBlob, boxShadow: `0 0 ${d.w}px ${d.w * 0.4}px rgba(40,20,0,0.5)`, flexShrink: 0 }} />
          </span>
        ))}
      </div>

      {/* icon */}
      <div className="relative flex h-14 w-14 items-center justify-center rounded-xl bg-amber-950/40 ring-1 ring-amber-900/40 group-hover:bg-amber-950/60 group-hover:ring-amber-800/60 transition-all duration-400">
        {"icon" in s && typeof s.icon === "function" ? (s.icon as (h: boolean) => React.ReactNode)(false) : null}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-400 rounded-xl">
          {("icon" in s && typeof s.icon === "function") ? (s.icon as (h: boolean) => React.ReactNode)(true) : null}
        </div>
      </div>

      <h3 className="display relative mt-7 text-2xl group-hover:text-amber-400 transition-colors duration-300">{s.title}</h3>
      <p className="relative mt-3 text-[15px] leading-relaxed text-steel">{s.blurb}</p>

      <div className="relative mt-7 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-amber-700/70 group-hover:text-amber-500/90 transition-colors duration-300">
        <span>Specification</span>
        <svg width="10" height="10" viewBox="0 0 12 12" fill="none" className="transition-transform duration-500 group-hover:translate-x-1" aria-hidden>
          <path d="M2 6h8m0 0L7 3m3 3L7 9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-amber-800/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    </motion.div>
  );
}

const plySheets = [
  { right: "0px",  width: "38px", bg: "rgba(230,235,240,0.18)", border: "rgba(220,230,240,0.35)", dur: "0.55s", delay: "0s"    },
  { right: "38px", width: "34px", bg: "rgba(210,218,228,0.13)", border: "rgba(200,215,230,0.28)", dur: "0.55s", delay: "0.08s" },
  { right: "70px", width: "30px", bg: "rgba(190,202,218,0.09)", border: "rgba(180,200,220,0.20)", dur: "0.55s", delay: "0.16s" },
];

function SinglePlyCard({ s }: { s: (typeof services)[0] }) {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.4, ease: cinematicEase }}
      className="ply-card group relative overflow-hidden rounded-2xl border border-blue-light/[0.16] bg-white/[0.03] p-7"
      style={{ transition: "border-color 0.4s, background 0.4s" }}
    >
      {/* subtle glow on hover */}
      <div aria-hidden className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-blue-light/[0.07] opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

      <style>{`
        .ply-card:hover .ply-sheet { transform: scaleY(1) !important; }
      `}</style>

      {plySheets.map((l, i) => (
        <div
          key={`h${i}`}
          aria-hidden
          className="ply-sheet pointer-events-none absolute top-0 bottom-0"
          style={{
            right: l.right,
            width: l.width,
            background: l.bg,
            borderLeft: `1px solid ${l.border}`,
            transformOrigin: "top",
            transform: "scaleY(0)",
            transition: `transform ${l.dur} cubic-bezier(0.22, 1, 0.36, 1) ${l.delay}`,
          }}
        >
          <div style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "3px",
            background: `linear-gradient(90deg, transparent, rgba(240,245,255,0.8), transparent)`,
          }} />
        </div>
      ))}

      <div className="relative flex h-14 w-14 items-center justify-center rounded-xl bg-blue-light/[0.08] ring-1 ring-blue-light/[0.18]">
        {typeof s.icon === "function" ? (s.icon as () => React.ReactNode)() : s.icon}
      </div>
      <h3 className="display relative mt-7 text-2xl">{s.title}</h3>
      <p className="relative mt-3 text-[15px] leading-relaxed text-steel">{s.blurb}</p>
      <div className="relative mt-7 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-blue-light/70">
        <span>Specification</span>
        <svg width="10" height="10" viewBox="0 0 12 12" fill="none" className="transition-transform duration-500 group-hover:translate-x-1" aria-hidden>
          <path d="M2 6h8m0 0L7 3m3 3L7 9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-blue-light/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    </motion.div>
  );
}

const repairTiles = [
  { left: "6%",  bottom: "12%", w: 38, h: 22, dur: "0.55s", delay: "0s",    rot: "-3deg" },
  { left: "22%", bottom: "26%", w: 34, h: 20, dur: "0.55s", delay: "0.08s", rot: "2deg"  },
  { left: "38%", bottom: "10%", w: 40, h: 22, dur: "0.55s", delay: "0.16s", rot: "-1deg" },
  { left: "58%", bottom: "30%", w: 36, h: 21, dur: "0.55s", delay: "0.22s", rot: "3deg"  },
  { left: "74%", bottom: "14%", w: 38, h: 22, dur: "0.55s", delay: "0.3s",  rot: "-2deg" },
];

function RepairCard({ s }: { s: (typeof services)[0] }) {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.4, ease: cinematicEase }}
      className="repair-card group relative overflow-hidden rounded-2xl border border-blue-light/[0.16] bg-white/[0.03] p-7"
      style={{ transition: "border-color 0.4s, background 0.4s" }}
    >
      <style>{`
        .repair-card:hover .repair-tile { transform: translateY(0) rotate(var(--r)) !important; opacity: 1 !important; }
        .repair-card:hover .repair-crack { stroke-dashoffset: 120 !important; opacity: 0.15 !important; }
      `}</style>

      {/* faint crack lines (default-visible, fade/seal on hover) */}
      <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 300 220" preserveAspectRatio="none">
        <path
          className="repair-crack"
          d="M 20 40 L 60 70 L 90 60 L 140 110 L 180 100 L 230 150 L 280 140"
          stroke="rgba(177,192,218,0.45)"
          strokeWidth="1"
          fill="none"
          strokeLinecap="round"
          strokeDasharray="120"
          strokeDashoffset="0"
          style={{ transition: "stroke-dashoffset 0.7s ease, opacity 0.6s ease", opacity: 0.55 }}
        />
        <path
          className="repair-crack"
          d="M 240 30 L 210 60 L 230 90 L 200 130 L 220 170"
          stroke="rgba(177,192,218,0.35)"
          strokeWidth="1"
          fill="none"
          strokeLinecap="round"
          strokeDasharray="120"
          strokeDashoffset="0"
          style={{ transition: "stroke-dashoffset 0.7s ease 0.1s, opacity 0.6s ease 0.1s", opacity: 0.45 }}
        />
      </svg>

      {/* slate tile patches sliding up from below */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        {repairTiles.map((t, i) => (
          <span
            key={i}
            className="repair-tile absolute"
            style={{
              left: t.left,
              bottom: t.bottom,
              width: t.w,
              height: t.h,
              background: "linear-gradient(135deg, rgba(95,110,135,0.65) 0%, rgba(70,85,108,0.7) 50%, rgba(55,68,88,0.75) 100%)",
              border: "1px solid rgba(177,192,218,0.25)",
              borderRadius: "2px",
              boxShadow: "0 2px 6px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.06)",
              transform: "translateY(140%) rotate(0deg)",
              opacity: 0,
              transition: `transform ${t.dur} cubic-bezier(0.22, 1, 0.36, 1) ${t.delay}, opacity ${t.dur} ease ${t.delay}`,
              ["--r" as string]: t.rot,
            }}
          />
        ))}
      </div>

      {/* hover glow */}
      <div aria-hidden className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-blue-light/[0.07] opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative flex h-14 w-14 items-center justify-center rounded-xl bg-blue-light/[0.08] ring-1 ring-blue-light/[0.18]">
        {typeof s.icon === "function" ? (s.icon as () => React.ReactNode)() : s.icon}
      </div>
      <h3 className="display relative mt-7 text-2xl">{s.title}</h3>
      <p className="relative mt-3 text-[15px] leading-relaxed text-steel">{s.blurb}</p>
      <div className="relative mt-7 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-blue-light/70">
        <span>Specification</span>
        <svg width="10" height="10" viewBox="0 0 12 12" fill="none" className="transition-transform duration-500 group-hover:translate-x-1" aria-hidden>
          <path d="M2 6h8m0 0L7 3m3 3L7 9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-blue-light/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    </motion.div>
  );
}

function FlatRoofCard({ s }: { s: (typeof services)[0] }) {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.4, ease: cinematicEase }}
      className="group relative overflow-hidden rounded-2xl border border-blue-light/[0.16] bg-white/[0.03] p-7 transition-colors hover:border-blue-light/[0.32] hover:bg-white/[0.05]"
    >
      {/* blueprint flat-roof plan view — fills the card */}
      <svg
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07] group-hover:opacity-[0.13] transition-opacity duration-500"
        viewBox="0 0 400 320"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* outer perimeter */}
        <rect x="20" y="20" width="360" height="280" stroke="#B1C0DA" strokeWidth="2.5" rx="3" />
        {/* parapet inner edge */}
        <rect x="40" y="40" width="320" height="240" stroke="#B1C0DA" strokeWidth="1.2" rx="2" strokeDasharray="0" />
        {/* parapet fill bars */}
        <rect x="20" y="20" width="360" height="22" fill="#B1C0DA" fillOpacity="0.15" />
        <rect x="20" y="278" width="360" height="22" fill="#B1C0DA" fillOpacity="0.15" />
        <rect x="20" y="20" width="22" height="280" fill="#B1C0DA" fillOpacity="0.15" />
        <rect x="358" y="20" width="22" height="280" fill="#B1C0DA" fillOpacity="0.15" />
        {/* membrane seam lines */}
        <line x1="120" y1="40" x2="120" y2="280" stroke="#B1C0DA" strokeWidth="0.8" strokeDasharray="4 6" />
        <line x1="200" y1="40" x2="200" y2="110" stroke="#B1C0DA" strokeWidth="0.8" strokeDasharray="4 6" />
        <line x1="200" y1="185" x2="200" y2="280" stroke="#B1C0DA" strokeWidth="0.8" strokeDasharray="4 6" />
        <line x1="280" y1="40" x2="280" y2="280" stroke="#B1C0DA" strokeWidth="0.8" strokeDasharray="4 6" />
        <line x1="40" y1="160" x2="158" y2="160" stroke="#B1C0DA" strokeWidth="0.8" strokeDasharray="4 6" />
        <line x1="242" y1="160" x2="360" y2="160" stroke="#B1C0DA" strokeWidth="0.8" strokeDasharray="4 6" />
        {/* drain — centre */}
        <circle cx="200" cy="160" r="42" stroke="#B1C0DA" strokeWidth="1.2" />
        <circle cx="200" cy="160" r="26" stroke="#B1C0DA" strokeWidth="1" />
        <circle cx="200" cy="160" r="10" stroke="#B1C0DA" strokeWidth="1.2" />
        <circle cx="200" cy="160" r="3" fill="#B1C0DA" fillOpacity="0.6" />
        {/* fall lines to drain */}
        <line x1="40" y1="40" x2="158" y2="118" stroke="#B1C0DA" strokeWidth="0.7" strokeDasharray="6 5" />
        <line x1="360" y1="40" x2="242" y2="118" stroke="#B1C0DA" strokeWidth="0.7" strokeDasharray="6 5" />
        <line x1="40" y1="280" x2="158" y2="202" stroke="#B1C0DA" strokeWidth="0.7" strokeDasharray="6 5" />
        <line x1="360" y1="280" x2="242" y2="202" stroke="#B1C0DA" strokeWidth="0.7" strokeDasharray="6 5" />
        {/* corner brackets */}
        <path d="M20 52 L20 20 L52 20" stroke="#B1C0DA" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <path d="M380 52 L380 20 L348 20" stroke="#B1C0DA" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <path d="M20 268 L20 300 L52 300" stroke="#B1C0DA" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <path d="M380 268 L380 300 L348 300" stroke="#B1C0DA" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        {/* crosshair at drain */}
        <line x1="200" y1="118" x2="200" y2="140" stroke="#B1C0DA" strokeWidth="0.8" />
        <line x1="200" y1="180" x2="200" y2="202" stroke="#B1C0DA" strokeWidth="0.8" />
        <line x1="158" y1="160" x2="178" y2="160" stroke="#B1C0DA" strokeWidth="0.8" />
        <line x1="222" y1="160" x2="242" y2="160" stroke="#B1C0DA" strokeWidth="0.8" />
      </svg>

      {/* hover glow */}
      <div aria-hidden className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-blue-light/[0.06] opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative flex h-14 w-14 items-center justify-center rounded-xl bg-blue-light/[0.08] ring-1 ring-blue-light/[0.18]">
        {typeof s.icon === "function" ? (s.icon as () => React.ReactNode)() : s.icon}
      </div>
      <h3 className="display relative mt-7 text-2xl">{s.title}</h3>
      <p className="relative mt-3 text-[15px] leading-relaxed text-steel">{s.blurb}</p>
      <div className="relative mt-7 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-blue-light/70">
        <span>Specification</span>
        <svg width="10" height="10" viewBox="0 0 12 12" fill="none" className="transition-transform duration-500 group-hover:translate-x-1" aria-hidden>
          <path d="M2 6h8m0 0L7 3m3 3L7 9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-blue-light/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    </motion.div>
  );
}

// ── Unique background SVGs ──────────────────────────────────────────────────

const bgPitched = (
  <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07] group-hover:opacity-[0.13] transition-opacity duration-500" viewBox="0 0 400 320" fill="none" preserveAspectRatio="xMidYMid slice">
    {/* Ridge */}
    <line x1="0" y1="80" x2="400" y2="80" stroke="#B1C0DA" strokeWidth="2.5" />
    {/* Rafters */}
    {[0,1,2,3,4,5].map(i => (
      <line key={i} x1={i*80} y1="80" x2={i*80+40} y2="320" stroke="#B1C0DA" strokeWidth="0.7" strokeDasharray="4 5" />
    ))}
    {/* Tile rows */}
    {[110,140,170,200,230,260,290,320].map((y,i) => (
      <g key={i}>
        <line x1="0" y1={y} x2="400" y2={y} stroke="#B1C0DA" strokeWidth="0.8" />
        {[0,1,2,3,4,5,6,7,8,9].map(j => (
          <line key={j} x1={j*40 + (i%2===0?0:20)} y1={y} x2={j*40 + (i%2===0?0:20)} y2={y+30} stroke="#B1C0DA" strokeWidth="0.5" strokeOpacity="0.6" />
        ))}
      </g>
    ))}
    {/* Hip lines */}
    <line x1="0" y1="80" x2="0" y2="320" stroke="#B1C0DA" strokeWidth="1.5" />
    <line x1="400" y1="80" x2="400" y2="320" stroke="#B1C0DA" strokeWidth="1.5" />
    {/* Corner brackets */}
    <path d="M0 110 L0 80 L30 80" stroke="#B1C0DA" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    <path d="M400 110 L400 80 L370 80" stroke="#B1C0DA" strokeWidth="1.8" fill="none" strokeLinecap="round" />
  </svg>
);

const bgRepairs = (
  <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07] group-hover:opacity-[0.13] transition-opacity duration-500" viewBox="0 0 400 320" fill="none" preserveAspectRatio="xMidYMid slice">
    {/* Surface grid */}
    {[0,1,2,3,4].map(i => <line key={`h${i}`} x1="0" y1={i*80} x2="400" y2={i*80} stroke="#B1C0DA" strokeWidth="0.6" strokeOpacity="0.5" />)}
    {[0,1,2,3,4,5].map(i => <line key={`v${i}`} x1={i*80} y1="0" x2={i*80} y2="320" stroke="#B1C0DA" strokeWidth="0.6" strokeOpacity="0.5" />)}
    {/* Crack lines */}
    <path d="M120 60 L145 110 L130 150 L165 210 L150 260" stroke="#B1C0DA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M145 110 L175 125 L195 105" stroke="#B1C0DA" strokeWidth="1" strokeLinecap="round" />
    <path d="M130 150 L100 165 L90 190" stroke="#B1C0DA" strokeWidth="1" strokeLinecap="round" />
    {/* Repair patch — dashed outline */}
    <rect x="100" y="90" width="120" height="140" stroke="#B1C0DA" strokeWidth="1.5" strokeDasharray="6 4" rx="4" />
    {/* Patch fill hatching */}
    {[0,1,2,3,4,5,6].map(i => (
      <line key={i} x1={100+i*20} y1="90" x2={100} y2={90+i*20} stroke="#B1C0DA" strokeWidth="0.5" strokeOpacity="0.5" />
    ))}
    {[0,1,2,3,4,5,6,7].map(i => (
      <line key={i} x1={220} y1={90+i*20} x2={220-i*20} y2="90" stroke="#B1C0DA" strokeWidth="0.5" strokeOpacity="0.5" />
    ))}
    {/* Wrench icon */}
    <circle cx="310" cy="80" r="22" stroke="#B1C0DA" strokeWidth="1.2" />
    <path d="M298 68 L322 92 M310 58 L310 68 M300 92 L310 80" stroke="#B1C0DA" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

const bgChimney = (
  <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07] group-hover:opacity-[0.13] transition-opacity duration-500" viewBox="0 0 400 320" fill="none" preserveAspectRatio="xMidYMid slice">
    {/* Chimney stack outline */}
    <rect x="140" y="20" width="120" height="240" stroke="#B1C0DA" strokeWidth="2" rx="2" />
    {/* Brick courses */}
    {Array.from({length:12}, (_,i) => i).map(i => (
      <g key={i}>
        <line x1="140" y1={20+i*20} x2="260" y2={20+i*20} stroke="#B1C0DA" strokeWidth="0.7" />
        {[0,1,2,3].map(j => (
          <line key={j} x1={140 + j*30 + (i%2===0?0:15)} y1={20+i*20} x2={140 + j*30 + (i%2===0?0:15)} y2={40+i*20} stroke="#B1C0DA" strokeWidth="0.5" strokeOpacity="0.6" />
        ))}
      </g>
    ))}
    {/* Flue liner — inner */}
    <rect x="170" y="30" width="60" height="220" stroke="#B1C0DA" strokeWidth="1" strokeDasharray="4 3" rx="2" />
    {/* Cap / pot */}
    <rect x="128" y="10" width="144" height="14" stroke="#B1C0DA" strokeWidth="1.5" rx="2" />
    {/* Haunching / flashing at base */}
    <path d="M110 260 L140 260 L140 280 L260 280 L260 260 L290 260" stroke="#B1C0DA" strokeWidth="1.8" strokeLinecap="round" />
    {/* Lead flashing lines */}
    <path d="M110 260 Q100 255 95 245" stroke="#B1C0DA" strokeWidth="1" strokeLinecap="round" strokeDasharray="4 3" />
    <path d="M290 260 Q300 255 305 245" stroke="#B1C0DA" strokeWidth="1" strokeLinecap="round" strokeDasharray="4 3" />
    {/* Corner marks */}
    <path d="M140 40 L140 20 L160 20" stroke="#B1C0DA" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    <path d="M260 40 L260 20 L240 20" stroke="#B1C0DA" strokeWidth="1.5" strokeLinecap="round" fill="none" />
  </svg>
);

const bgFascias = (
  <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07] group-hover:opacity-[0.13] transition-opacity duration-500" viewBox="0 0 400 320" fill="none" preserveAspectRatio="xMidYMid slice">
    {/* Rafter feet across top */}
    {[0,1,2,3,4,5,6].map(i => (
      <rect key={i} x={i*60-10} y="20" width="36" height="80" stroke="#B1C0DA" strokeWidth="0.8" rx="2" />
    ))}
    {/* Fascia board — horizontal */}
    <rect x="0" y="100" width="400" height="30" stroke="#B1C0DA" strokeWidth="2" />
    <line x1="0" y1="112" x2="400" y2="112" stroke="#B1C0DA" strokeWidth="0.6" strokeDasharray="3 4" />
    {/* Soffit — underside panel */}
    <rect x="0" y="130" width="400" height="40" stroke="#B1C0DA" strokeWidth="1.5" />
    {/* Soffit vent slots */}
    {[0,1,2,3,4,5,6].map(i => (
      <rect key={i} x={20+i*56} y="140" width="30" height="14" stroke="#B1C0DA" strokeWidth="0.8" rx="3" />
    ))}
    {/* Gutter profile */}
    <path d="M0 170 Q200 200 400 170" stroke="#B1C0DA" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    <path d="M0 170 Q200 215 400 170" stroke="#B1C0DA" strokeWidth="1" fill="none" strokeDasharray="4 4" />
    {/* Downpipe */}
    <rect x="350" y="190" width="20" height="130" stroke="#B1C0DA" strokeWidth="1.5" rx="3" />
    <ellipse cx="360" cy="190" rx="10" ry="5" stroke="#B1C0DA" strokeWidth="1.2" />
    {/* Fixing screws */}
    {[40,120,200,280,360].map(x => (
      <circle key={x} cx={x} cy="115" r="3" stroke="#B1C0DA" strokeWidth="1" />
    ))}
    {/* Corner bracket */}
    <path d="M0 130 L0 100 L30 100" stroke="#B1C0DA" strokeWidth="1.8" fill="none" strokeLinecap="round" />
  </svg>
);

const bgLeadwork = (
  <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07] group-hover:opacity-[0.13] transition-opacity duration-500" viewBox="0 0 400 320" fill="none" preserveAspectRatio="xMidYMid slice">
    {/* Lead rolls / bossed sheet rows */}
    {[0,1,2,3,4,5,6].map(i => (
      <path key={i} d={`M0 ${40+i*42} Q100 ${28+i*42} 200 ${40+i*42} Q300 ${52+i*42} 400 ${40+i*42}`} stroke="#B1C0DA" strokeWidth={i===0||i===6?"2":"1"} fill="none" strokeLinecap="round" />
    ))}
    {/* Lap joints — vertical seams */}
    {[80,160,240,320].map(x => (
      <line key={x} x1={x} y1="40" x2={x} y2="290" stroke="#B1C0DA" strokeWidth="1.5" strokeDasharray="5 4" />
    ))}
    {/* Flashing step detail — left */}
    <path d="M20 80 L20 60 L60 60 L60 100 L100 100 L100 140 L140 140 L140 180" stroke="#B1C0DA" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    {/* Flashing detail — right */}
    <path d="M380 80 L380 60 L340 60 L340 100 L300 100 L300 140 L260 140 L260 180" stroke="#B1C0DA" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    {/* Bossed corners — circles at intersections */}
    {[[80,82],[160,124],[240,82],[320,124]].map(([x,y],i) => (
      <circle key={i} cx={x} cy={y} r="6" stroke="#B1C0DA" strokeWidth="1.2" />
    ))}
    {/* Roll cap at top */}
    <ellipse cx="200" cy="42" rx="200" ry="8" stroke="#B1C0DA" strokeWidth="1" strokeDasharray="4 3" />
  </svg>
);

// ── Generic design card ────────────────────────────────────────────────────

function DesignCard({ s, bg }: { s: (typeof services)[0]; bg: React.ReactNode }) {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.4, ease: cinematicEase }}
      className="group relative overflow-hidden rounded-2xl border border-blue-light/[0.16] bg-white/[0.03] p-7 transition-colors hover:border-blue-light/[0.32] hover:bg-white/[0.05]"
    >
      {bg}
      <div aria-hidden className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-blue-light/[0.06] opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
      <div className="relative flex h-14 w-14 items-center justify-center rounded-xl bg-blue-light/[0.08] ring-1 ring-blue-light/[0.18]">
        {typeof s.icon === "function" ? (s.icon as () => React.ReactNode)() : s.icon}
      </div>
      <h3 className="display relative mt-7 text-2xl">{s.title}</h3>
      <p className="relative mt-3 text-[15px] leading-relaxed text-steel">{s.blurb}</p>
      <div className="relative mt-7 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-blue-light/70">
        <span>Specification</span>
        <svg width="10" height="10" viewBox="0 0 12 12" fill="none" className="transition-transform duration-500 group-hover:translate-x-1" aria-hidden>
          <path d="M2 6h8m0 0L7 3m3 3L7 9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-blue-light/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    </motion.div>
  );
}

export function Services() {
  return (
    <section id="services" className="relative isolate overflow-hidden py-32 md:py-40">
      <style>{`
        @keyframes plySlide {
          from { transform: translateX(-101%); }
          to   { transform: translateX(0); }
        }
        @keyframes plyEdge {
          from { left: 0; transform: translateX(-101%); }
          to   { left: 0; transform: translateX(calc(100vw)); }
        }
        @keyframes meltDrip {
          0%   { height: 0px;   opacity: 0; }
          8%   { height: 6px;   opacity: 1; }
          40%  { height: 80px;  opacity: 1; }
          70%  { height: 160px; opacity: 0.9; }
          88%  { height: 210px; opacity: 0.5; }
          100% { height: 230px; opacity: 0; }
        }
      `}</style>

      <div
        className="absolute inset-0 -z-10"
        style={{ background: "linear-gradient(180deg, rgba(27,35,48,1) 0%, rgba(41,52,68,1) 100%)" }}
      />


      <motion.div variants={stagger(0.06)} {...inView} className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <motion.p variants={fadeUp} className="eyebrow">What we install</motion.p>
            <motion.h2 variants={fadeUp} className="display mt-6 max-w-3xl text-balance text-4xl leading-[1.05] sm:text-5xl md:text-[56px]">
              Every roofing job,
              <br />
              <span className="text-blue-light/80">one trusted team.</span>
            </motion.h2>
          </div>
          <motion.p variants={fadeUp} className="max-w-sm text-sm text-steel">
            No job too big or too small. Residential and commercial across Birmingham, Lichfield, Sutton Coldfield and beyond.
          </motion.p>
        </div>

        <motion.div variants={stagger(0.08, 0.1)} className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) =>
            s.theme === "flatroof"
              ? <FlatRoofCard key={s.title} s={s} />
              : s.theme === "repair"
              ? <RepairCard key={s.title} s={s} />
              : s.theme === "pitched"
              ? <DesignCard key={s.title} s={s} bg={bgPitched} />
              : s.theme === "chimney"
              ? <DesignCard key={s.title} s={s} bg={bgChimney} />
              : s.theme === "fascias"
              ? <DesignCard key={s.title} s={s} bg={bgFascias} />
              : s.theme === "leadwork"
              ? <DesignCard key={s.title} s={s} bg={bgLeadwork} />
              : <DesignCard key={(s as {title:string}).title} s={s as (typeof services)[0]} bg={null} />
          )}
        </motion.div>
      </motion.div>
    </section>
  );
}
