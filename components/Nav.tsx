"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { cinematicEase } from "@/lib/motion";

const links = [
  { href: "#services", label: "Services" },
  { href: "#credentials", label: "Why us" },
  { href: "#gallery", label: "Gallery" },
  { href: "#quote", label: "Quote" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const { scrollY } = useScroll();
  const blur = useTransform(scrollY, [0, 80], [0, 16]);
  const bg = useTransform(
    scrollY,
    [0, 80],
    ["rgba(27, 35, 48, 0)", "rgba(27, 35, 48, 0.72)"],
  );
  const border = useTransform(
    scrollY,
    [0, 80],
    ["rgba(177, 192, 218, 0)", "rgba(177, 192, 218, 0.14)"],
  );

  return (
    <motion.header
      style={{
        backdropFilter: useTransform(blur, (b) => `blur(${b}px) saturate(140%)`),
        backgroundColor: bg,
        borderBottomColor: border,
      }}
      className="fixed inset-x-0 top-0 z-50 border-b transition-colors"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-8 px-6 lg:px-10">
        <motion.a
          href="#top"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: cinematicEase }}
          className="flex items-center gap-2.5"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="M3 13 L12 4 L21 13"
              stroke="#B1C0DA"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M6 12 V20 H18 V12"
              stroke="#B1C0DA"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.55"
            />
          </svg>
          <span className="text-[15px] font-semibold tracking-tight text-white">
            Roof Academy
            <span className="text-blue-light/70"> Ltd</span>
          </span>
        </motion.a>

        <nav className="ml-auto hidden items-center gap-8 md:flex">
          {links.map((l, i) => (
            <motion.a
              key={l.href}
              href={l.href}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                ease: cinematicEase,
                delay: 0.1 + i * 0.05,
              }}
              className="text-[13.5px] text-blue-light/70 transition-colors hover:text-white"
            >
              {l.label}
            </motion.a>
          ))}
        </nav>

        <motion.a
          href="#quote"
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: cinematicEase, delay: 0.3 }}
          className="group relative inline-flex items-center gap-2 rounded-full border border-blue-light/30 bg-white/[0.04] px-4 py-2 text-[13px] font-medium text-white transition-all hover:border-blue-light/60 hover:bg-white/[0.08]"
        >
          Get a quote
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
            <path
              d="M2 6h8m0 0L7 3m3 3L7 9"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-transform group-hover:translate-x-0.5"
            />
          </svg>
        </motion.a>
      </div>
    </motion.header>
  );
}
