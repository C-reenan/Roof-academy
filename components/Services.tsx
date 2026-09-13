"use client";

import { motion } from "framer-motion";
import { fadeUp, inView, stagger } from "@/lib/motion";

const stroke = "#5CC0F2";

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

// ── Subtle architectural blueprint backgrounds (one per service) ────────────

const bgFlat = (
  <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06] group-hover:opacity-[0.11] transition-opacity duration-700" viewBox="0 0 400 320" fill="none" preserveAspectRatio="xMidYMid slice">
    <rect x="20" y="20" width="360" height="280" stroke={stroke} strokeWidth="2.5" rx="3" />
    <rect x="40" y="40" width="320" height="240" stroke={stroke} strokeWidth="1.2" rx="2" />
    <rect x="20" y="20" width="360" height="22" fill={stroke} fillOpacity="0.15" />
    <rect x="20" y="278" width="360" height="22" fill={stroke} fillOpacity="0.15" />
    <rect x="20" y="20" width="22" height="280" fill={stroke} fillOpacity="0.15" />
    <rect x="358" y="20" width="22" height="280" fill={stroke} fillOpacity="0.15" />
    <line x1="120" y1="40" x2="120" y2="280" stroke={stroke} strokeWidth="0.8" strokeDasharray="4 6" />
    <line x1="280" y1="40" x2="280" y2="280" stroke={stroke} strokeWidth="0.8" strokeDasharray="4 6" />
    <circle cx="200" cy="160" r="42" stroke={stroke} strokeWidth="1.2" />
    <circle cx="200" cy="160" r="26" stroke={stroke} strokeWidth="1" />
    <circle cx="200" cy="160" r="10" stroke={stroke} strokeWidth="1.2" />
    <line x1="40" y1="40" x2="158" y2="118" stroke={stroke} strokeWidth="0.7" strokeDasharray="6 5" />
    <line x1="360" y1="40" x2="242" y2="118" stroke={stroke} strokeWidth="0.7" strokeDasharray="6 5" />
    <line x1="40" y1="280" x2="158" y2="202" stroke={stroke} strokeWidth="0.7" strokeDasharray="6 5" />
    <line x1="360" y1="280" x2="242" y2="202" stroke={stroke} strokeWidth="0.7" strokeDasharray="6 5" />
    <path d="M20 52 L20 20 L52 20" stroke={stroke} strokeWidth="1.8" fill="none" strokeLinecap="round" />
    <path d="M380 52 L380 20 L348 20" stroke={stroke} strokeWidth="1.8" fill="none" strokeLinecap="round" />
    <path d="M20 268 L20 300 L52 300" stroke={stroke} strokeWidth="1.8" fill="none" strokeLinecap="round" />
    <path d="M380 268 L380 300 L348 300" stroke={stroke} strokeWidth="1.8" fill="none" strokeLinecap="round" />
  </svg>
);

const bgPitched = (
  <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06] group-hover:opacity-[0.11] transition-opacity duration-700" viewBox="0 0 400 320" fill="none" preserveAspectRatio="xMidYMid slice">
    <line x1="0" y1="80" x2="400" y2="80" stroke={stroke} strokeWidth="2.5" />
    {[0,1,2,3,4,5].map(i => (
      <line key={i} x1={i*80} y1="80" x2={i*80+40} y2="320" stroke={stroke} strokeWidth="0.7" strokeDasharray="4 5" />
    ))}
    {[110,140,170,200,230,260,290,320].map((y,i) => (
      <g key={i}>
        <line x1="0" y1={y} x2="400" y2={y} stroke={stroke} strokeWidth="0.8" />
        {[0,1,2,3,4,5,6,7,8,9].map(j => (
          <line key={j} x1={j*40 + (i%2===0?0:20)} y1={y} x2={j*40 + (i%2===0?0:20)} y2={y+30} stroke={stroke} strokeWidth="0.5" strokeOpacity="0.6" />
        ))}
      </g>
    ))}
    <line x1="0" y1="80" x2="0" y2="320" stroke={stroke} strokeWidth="1.5" />
    <line x1="400" y1="80" x2="400" y2="320" stroke={stroke} strokeWidth="1.5" />
    <path d="M0 110 L0 80 L30 80" stroke={stroke} strokeWidth="1.8" fill="none" strokeLinecap="round" />
    <path d="M400 110 L400 80 L370 80" stroke={stroke} strokeWidth="1.8" fill="none" strokeLinecap="round" />
  </svg>
);

const bgRepairs = (
  <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06] group-hover:opacity-[0.11] transition-opacity duration-700" viewBox="0 0 400 320" fill="none" preserveAspectRatio="xMidYMid slice">
    {[0,1,2,3,4].map(i => <line key={`h${i}`} x1="0" y1={i*80} x2="400" y2={i*80} stroke={stroke} strokeWidth="0.6" strokeOpacity="0.5" />)}
    {[0,1,2,3,4,5].map(i => <line key={`v${i}`} x1={i*80} y1="0" x2={i*80} y2="320" stroke={stroke} strokeWidth="0.6" strokeOpacity="0.5" />)}
    <rect x="100" y="90" width="120" height="140" stroke={stroke} strokeWidth="1.5" strokeDasharray="6 4" rx="4" />
    {[0,1,2,3,4,5,6].map(i => (
      <line key={i} x1={100+i*20} y1="90" x2={100} y2={90+i*20} stroke={stroke} strokeWidth="0.5" strokeOpacity="0.5" />
    ))}
    <circle cx="310" cy="80" r="22" stroke={stroke} strokeWidth="1.2" />
    <path d="M298 68 L322 92 M310 58 L310 68 M300 92 L310 80" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

const bgChimney = (
  <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06] group-hover:opacity-[0.11] transition-opacity duration-700" viewBox="0 0 400 320" fill="none" preserveAspectRatio="xMidYMid slice">
    <rect x="140" y="20" width="120" height="240" stroke={stroke} strokeWidth="2" rx="2" />
    {Array.from({length:12}, (_,i) => i).map(i => (
      <g key={i}>
        <line x1="140" y1={20+i*20} x2="260" y2={20+i*20} stroke={stroke} strokeWidth="0.7" />
        {[0,1,2,3].map(j => (
          <line key={j} x1={140 + j*30 + (i%2===0?0:15)} y1={20+i*20} x2={140 + j*30 + (i%2===0?0:15)} y2={40+i*20} stroke={stroke} strokeWidth="0.5" strokeOpacity="0.6" />
        ))}
      </g>
    ))}
    <rect x="170" y="30" width="60" height="220" stroke={stroke} strokeWidth="1" strokeDasharray="4 3" rx="2" />
    <rect x="128" y="10" width="144" height="14" stroke={stroke} strokeWidth="1.5" rx="2" />
    <path d="M110 260 L140 260 L140 280 L260 280 L260 260 L290 260" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

const bgFascias = (
  <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06] group-hover:opacity-[0.11] transition-opacity duration-700" viewBox="0 0 400 320" fill="none" preserveAspectRatio="xMidYMid slice">
    {[0,1,2,3,4,5,6].map(i => (
      <rect key={i} x={i*60-10} y="20" width="36" height="80" stroke={stroke} strokeWidth="0.8" rx="2" />
    ))}
    <rect x="0" y="100" width="400" height="30" stroke={stroke} strokeWidth="2" />
    <rect x="0" y="130" width="400" height="40" stroke={stroke} strokeWidth="1.5" />
    {[0,1,2,3,4,5,6].map(i => (
      <rect key={i} x={20+i*56} y="140" width="30" height="14" stroke={stroke} strokeWidth="0.8" rx="3" />
    ))}
    <path d="M0 170 Q200 200 400 170" stroke={stroke} strokeWidth="2.5" fill="none" strokeLinecap="round" />
    <rect x="350" y="190" width="20" height="130" stroke={stroke} strokeWidth="1.5" rx="3" />
    <ellipse cx="360" cy="190" rx="10" ry="5" stroke={stroke} strokeWidth="1.2" />
  </svg>
);

const bgLeadwork = (
  <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06] group-hover:opacity-[0.11] transition-opacity duration-700" viewBox="0 0 400 320" fill="none" preserveAspectRatio="xMidYMid slice">
    {[0,1,2,3,4,5,6].map(i => (
      <path key={i} d={`M0 ${40+i*42} Q100 ${28+i*42} 200 ${40+i*42} Q300 ${52+i*42} 400 ${40+i*42}`} stroke={stroke} strokeWidth={i===0||i===6?"2":"1"} fill="none" strokeLinecap="round" />
    ))}
    {[80,160,240,320].map(x => (
      <line key={x} x1={x} y1="40" x2={x} y2="290" stroke={stroke} strokeWidth="1.5" strokeDasharray="5 4" />
    ))}
    <path d="M20 80 L20 60 L60 60 L60 100 L100 100 L100 140 L140 140 L140 180" stroke={stroke} strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M380 80 L380 60 L340 60 L340 100 L300 100 L300 140 L260 140 L260 180" stroke={stroke} strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const bgByTheme: Record<(typeof services)[number]["theme"], React.ReactNode> = {
  flatroof: bgFlat,
  pitched: bgPitched,
  repair: bgRepairs,
  chimney: bgChimney,
  fascias: bgFascias,
  leadwork: bgLeadwork,
};

// ── One restrained, tactile card for every service ──────────────────────────

function ServiceCard({ s }: { s: (typeof services)[number] }) {
  return (
    <motion.div
      variants={fadeUp}
      className="card-premium group relative overflow-hidden rounded-2xl p-8"
    >
      {bgByTheme[s.theme]}

      {/* soft brand glow that warms on hover */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-blue-light/[0.05] opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100"
      />

      <div className="relative flex h-14 w-14 items-center justify-center rounded-xl bg-blue-light/[0.08] ring-1 ring-blue-light/[0.16] transition-all duration-500 group-hover:bg-blue-light/[0.12] group-hover:ring-blue-light/[0.30]">
        {s.icon()}
      </div>

      <h3 className="display relative mt-8 text-2xl md:text-[26px]">{s.title}</h3>
      <p className="relative mt-3 text-[15px] leading-relaxed text-steel">{s.blurb}</p>

      <div className="relative mt-8 flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-accent/70 transition-colors duration-300 group-hover:text-accent">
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
    <section id="services" className="relative isolate overflow-hidden py-24 md:py-36">
      <div
        className="absolute inset-0 -z-10"
        style={{ background: "linear-gradient(180deg, rgba(15,40,62,0.82) 0%, rgba(22,52,80,0.82) 100%)" }}
      />

      <motion.div variants={stagger(0.06)} {...inView} className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <motion.p variants={fadeUp} className="eyebrow">What we install</motion.p>
            <motion.h2 variants={fadeUp} className="display mt-6 max-w-3xl text-balance text-4xl leading-[1.05] sm:text-5xl md:text-[60px]">
              Every roofing job,
              <br />
              <span className="text-accent/90">one trusted team.</span>
            </motion.h2>
          </div>
          <motion.p variants={fadeUp} className="max-w-sm text-[15px] leading-relaxed text-steel">
            No job too big or too small. Residential and commercial across Birmingham, Lichfield, Sutton Coldfield and beyond.
          </motion.p>
        </div>

        <motion.div variants={stagger(0.08, 0.1)} className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceCard key={s.title} s={s} />
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
