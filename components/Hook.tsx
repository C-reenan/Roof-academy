"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { cinematicEase, fadeUp, inView, stagger } from "@/lib/motion";

const lines = [
  "Your roof is the first",
  "line of defence.",
];

export function Hook() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const glow = useTransform(scrollYProgress, [0, 0.5, 1], [0, 0.3, 0]);

  return (
    <section ref={ref} className="relative isolate overflow-hidden py-32 md:py-44">
      <motion.div
        style={{ opacity: glow }}
        className="absolute left-1/2 top-1/2 -z-10 h-[600px] w-[1200px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        aria-hidden
      >
        <div
          className="h-full w-full"
          style={{
            background:
              "radial-gradient(ellipse, rgba(177,192,218,0.18) 0%, transparent 60%)",
          }}
        />
      </motion.div>

      <motion.div
        variants={stagger(0.18, 0.05)}
        {...inView}
        className="relative mx-auto max-w-5xl px-6 text-center lg:px-10"
      >
        <motion.p variants={fadeUp} className="eyebrow">
          The problem
        </motion.p>

        <h2 className="display mt-8 text-balance text-[10vw] leading-[1.02] sm:text-6xl md:text-7xl lg:text-[80px]">
          {lines.map((line, i) => (
            <motion.span
              key={i}
              variants={fadeUp}
              className="block bg-gradient-to-b from-white to-blue-light/80 bg-clip-text text-transparent"
            >
              {line}
            </motion.span>
          ))}
        </h2>

        <motion.p
          variants={fadeUp}
          className="mx-auto mt-10 max-w-2xl text-balance text-lg text-steel md:text-xl"
        >
          A roof problem rarely announces itself — it seeps, it stains, it spreads.
          By the time you notice it inside, the damage outside is already well underway.
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="mx-auto mt-16 grid max-w-3xl grid-cols-1 gap-px overflow-hidden rounded-2xl border border-blue-light/[0.18] bg-blue-light/[0.06] md:grid-cols-3"
        >
          {[
            { stat: "1 in 3", label: "flat roofs fail before 15 years" },
            { stat: "£8k+", label: "average repair after a leak" },
            { stat: "72 hrs", label: "for damp to reach insulation" },
          ].map((item, i) => (
            <motion.div
              key={item.stat}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{
                duration: 0.9,
                ease: cinematicEase,
                delay: 0.1 + i * 0.1,
              }}
              className="bg-navy-deep p-8 text-left"
            >
              <div className="display text-3xl text-blue-light md:text-4xl">
                {item.stat}
              </div>
              <div className="mt-2 text-sm text-steel">{item.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
