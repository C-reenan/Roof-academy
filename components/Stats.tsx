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

const stats = [
  {
    value: <Counter to={30} suffix="+" />,
    label: "Years experience",
  },
  {
    value: <Counter to={5} suffix="★" />,
    label: "Star rating — 25 reviews",
  },
  {
    value: <Counter to={100} suffix="%" />,
    label: "Free, no-obligation quotes",
  },
  {
    value: "B'ham",
    label: "Based in Birmingham",
  },
];

export function Stats() {
  return (
    <section className="relative isolate overflow-hidden py-32 md:py-40">
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(160deg, rgba(41,52,68,1) 0%, rgba(27,35,48,1) 100%)",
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
            <span className="text-blue-light/80">Ltd.</span>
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
              className="bg-navy-deep p-8 md:p-10"
            >
              <div className="display text-5xl text-blue-light md:text-6xl">
                {s.value}
              </div>
              <div className="mt-3 text-xs uppercase tracking-[0.2em] text-steel">
                {s.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
