"use client";

import { motion, useInView, animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { cinematicEase, fadeUp, inView, stagger } from "@/lib/motion";

const ic = "#5CC0F2";

/* Animated number counter */
function Counter({
  to,
  prefix = "",
  suffix = "",
  duration = 1.6,
}: {
  to: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.6 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, to, {
      duration,
      ease: cinematicEase,
      onUpdate: (v) => setValue(v),
    });
    return () => controls.stop();
  }, [isInView, to, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {Math.round(value).toLocaleString()}
      {suffix}
    </span>
  );
}

/* Compact company stats */
const stats = [
  { value: <Counter to={30} suffix="+" />, label: "Years experience" },
  { value: <Counter to={5} suffix=".0★" />, label: "Rated · 25 reviews" },
  { value: <Counter to={100} suffix="%" />, label: "Free quotes" },
  { value: "B'ham", label: "Family-run, local" },
];

/* Problem facts — understated, they justify why the work matters */
const facts = [
  { stat: "1 in 3", label: "flat roofs fail before 15 years" },
  { stat: "£8k+", label: "average repair after a leak" },
  { stat: "72 hrs", label: "for damp to reach insulation" },
];

/* Why homeowners choose us */
const badges = [
  { title: "Fully Insured", sub: "Every job fully covered — total peace of mind." },
  { title: "30+ Years Experience", sub: "Three decades across Birmingham & the Midlands." },
  { title: "Family-Run", sub: "Personal service and honest pricing, every time." },
  { title: "Free Quotes", sub: "Transparent pricing — we quote before we start." },
];

function Tick() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="shrink-0" aria-hidden>
      <circle cx="12" cy="12" r="10" stroke={ic} strokeWidth="1.5" fill="rgba(92,192,242,0.06)" />
      <path d="M8 12.5l2.5 2.5L16 9.5" stroke={ic} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function WhyUs() {
  return (
    <section
      id="credentials"
      className="relative isolate overflow-hidden py-24 md:py-36"
    >
      {/* Base gradient — translucent so the global backdrop shows through */}
      <div
        className="absolute inset-0 -z-20"
        style={{ background: "linear-gradient(160deg, rgba(22,52,80,0.80) 0%, rgba(15,40,62,0.86) 100%)" }}
      />

      {/* ── Sheltering roof — spans the top, drawing in like it covers the section ── */}
      <svg
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-40 w-full md:h-56"
        viewBox="0 0 1440 220"
        fill="none"
        preserveAspectRatio="none"
      >
        <motion.path
          d="M -20 210 L 720 40 L 1460 210"
          stroke={ic}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.4 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.8, ease: cinematicEase }}
        />
        <motion.path
          d="M 120 210 L 720 72 L 1320 210"
          stroke={ic}
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.15 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.8, ease: cinematicEase, delay: 0.25 }}
        />
      </svg>

      {/* ── Cracks — thin fractures that draw in, low-key ── */}
      <svg
        aria-hidden
        className="pointer-events-none absolute right-[6%] top-[30%] -z-10 hidden h-64 w-40 opacity-[0.14] md:block"
        viewBox="0 0 120 240"
        fill="none"
      >
        <motion.path
          d="M60 0 L52 40 L66 70 L48 110 L60 150 L44 195 L58 240"
          stroke={ic}
          strokeWidth="1.2"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 2.2, ease: cinematicEase, delay: 0.4 }}
        />
        <motion.path
          d="M52 40 L30 55 M66 70 L92 82 M48 110 L24 128 M60 150 L86 168"
          stroke={ic}
          strokeWidth="0.8"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 2, ease: cinematicEase, delay: 0.9 }}
        />
      </svg>

      {/* ── Bricks building up along the base ── */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 flex flex-col items-center opacity-[0.10]">
        {[0, 1, 2].map((row) => (
          <div key={row} className="flex" style={{ transform: row % 2 ? "translateX(28px)" : "none" }}>
            {Array.from({ length: 26 }).map((_, i) => (
              <motion.span
                key={i}
                className="m-[2px] block h-4 w-14 rounded-[2px] border border-blue-light/40 bg-blue-light/[0.06] md:h-5 md:w-20"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  ease: cinematicEase,
                  delay: (2 - row) * 0.25 + i * 0.02,
                }}
              />
            ))}
          </div>
        ))}
      </div>

      <motion.div
        variants={stagger(0.08)}
        {...inView}
        className="relative mx-auto max-w-6xl px-6 lg:px-10"
      >
        {/* Header — problem + company in one voice */}
        <motion.p variants={fadeUp} className="eyebrow">
          Why homeowners choose us
        </motion.p>
        <motion.h2
          variants={fadeUp}
          className="display mt-5 max-w-3xl text-balance text-3xl leading-[1.06] sm:text-4xl md:text-5xl"
        >
          Your roof is the first line of defence.
        </motion.h2>
        <motion.p
          variants={fadeUp}
          className="mt-5 max-w-2xl text-[15px] leading-relaxed text-steel md:text-base"
        >
          A roof problem rarely announces itself — it seeps, it stains, it spreads. For over 30 years,
          our family-run team has protected homes and businesses across Birmingham and the Midlands,
          with reliable work that lasts.
        </motion.p>

        {/* Problem facts — understated inline strip */}
        <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-2.5">
          {facts.map((f) => (
            <span
              key={f.stat}
              className="inline-flex items-center gap-2 rounded-full border border-blue-light/[0.16] bg-white/[0.03] px-3.5 py-1.5 text-[12px] text-steel"
            >
              <span className="display text-accent">{f.stat}</span>
              {f.label}
            </span>
          ))}
        </motion.div>

        {/* Compact company stat bar */}
        <motion.div
          variants={fadeUp}
          className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-blue-light/[0.16] bg-blue-light/[0.06] sm:grid-cols-4"
        >
          {stats.map((s, i) => (
            <div key={i} className="bg-navy-deep/80 p-4 md:p-5">
              <div className="display text-2xl text-accent md:text-3xl">{s.value}</div>
              <div className="mt-1.5 text-[10px] uppercase tracking-[0.18em] text-steel">{s.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Why-us badges — compact, clean */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {badges.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: cinematicEase, delay: 0.05 + i * 0.08 }}
              className="group rounded-xl border border-blue-light/[0.16] bg-white/[0.03] p-4 transition-colors hover:border-blue-light/[0.32] hover:bg-white/[0.05]"
            >
              <div className="flex items-center gap-2.5">
                <Tick />
                <h3 className="display text-[15px] md:text-base">{b.title}</h3>
              </div>
              <p className="mt-2 text-[13px] leading-snug text-steel">{b.sub}</p>
            </motion.div>
          ))}
        </div>

        {/* Address footnote */}
        <motion.div
          variants={fadeUp}
          className="mt-8 flex items-center gap-3 text-[13px] text-steel"
        >
          <span className="h-px w-8 bg-blue-light/50" />
          Roof Academy Ltd · 41 Giles Close, Birmingham, B33 8DU
        </motion.div>
      </motion.div>
    </section>
  );
}
