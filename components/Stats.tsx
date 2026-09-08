"use client";

import { motion, useInView, animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { cinematicEase, fadeUp, inView, stagger } from "@/lib/motion";

function Counter({
  to,
  prefix = "",
  suffix = "",
  duration = 1.8,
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

const ic = "#5CC0F2";

const stats = [
  {
    value: <Counter to={30} suffix="+" />,
    label: "Years experience",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M12 2l7 3v6c0 4.4-3 8.2-7 9-4-0.8-7-4.6-7-9V5l7-3z" stroke={ic} strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M9 12l2 2 4-4" stroke={ic} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    value: <Counter to={5} suffix="★" />,
    label: "Star rating — 25 reviews",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 17.9 6.8 19.6l1-5.8-4.3-4.1 5.9-.9L12 3.5z" stroke={ic} strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    value: <Counter to={100} suffix="%" />,
    label: "Free, no-obligation quotes",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
        <circle cx="12" cy="12" r="9" stroke={ic} strokeWidth="1.5" />
        <path d="M8 12.5l2.5 2.5L16 9.5" stroke={ic} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    value: "B'ham",
    label: "Based in Birmingham",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M12 21s7-5.2 7-11a7 7 0 10-14 0c0 5.8 7 11 7 11z" stroke={ic} strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="12" cy="10" r="2.5" stroke={ic} strokeWidth="1.5" />
      </svg>
    ),
  },
];

export function Stats() {
  return (
    <section className="relative isolate overflow-hidden py-32 md:py-40">
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(160deg, rgba(22,52,80,1) 0%, rgba(15,40,62,1) 100%)",
        }}
      />
      <div className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-blue-light/30 to-transparent" />

      <motion.div
        variants={stagger(0.12)}
        {...inView}
        className="mx-auto grid max-w-7xl items-end gap-16 px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-24 lg:px-10"
      >
        <div>
          <motion.p variants={fadeUp} className="eyebrow">
            Meet the team built for it
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="display mt-6 text-balance text-5xl leading-[1.02] sm:text-6xl md:text-[64px]"
          >
            Roof Academy
            <br />
            <span className="text-accent/80">Ltd.</span>
          </motion.h2>
          <motion.div
            variants={fadeUp}
            className="mt-8 flex items-center gap-4 text-steel"
          >
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 80 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1.2, ease: cinematicEase, delay: 0.3 }}
              className="h-px bg-blue-light/60"
            />
            <span className="text-sm tracking-wide">
              41 Giles Close, Birmingham, B33 8DU
            </span>
          </motion.div>
          <motion.p
            variants={fadeUp}
            className="mt-8 max-w-xl text-balance text-base text-steel md:text-lg"
          >
            A family-run roofing business with over 30 years of experience. We deliver reliable, long-lasting solutions for homes and commercial properties across Birmingham and the surrounding areas.
          </motion.p>
        </div>

        <motion.div
          variants={stagger(0.1, 0.2)}
          className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-blue-light/[0.18] bg-blue-light/[0.08]"
        >
          {stats.map((s, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="group bg-navy-deep p-8 transition-colors duration-500 hover:bg-white/[0.02] md:p-10"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-light/[0.08] ring-1 ring-blue-light/[0.16] transition-all duration-500 group-hover:ring-blue-light/[0.30]">
                {s.icon}
              </div>
              <div className="display mt-6 text-5xl text-accent md:text-6xl">
                {s.value}
              </div>
              <div className="mt-3 text-[11px] uppercase tracking-[0.22em] text-steel">
                {s.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
