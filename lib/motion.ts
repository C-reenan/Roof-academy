import type { Transition, Variants } from "framer-motion";

// Signature easing pulled from the Remotion source.
export const cinematicEase: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const standard: Transition = {
  duration: 0.9,
  ease: cinematicEase,
};

export const quick: Transition = {
  duration: 0.55,
  ease: cinematicEase,
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: standard,
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: standard,
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  show: {
    opacity: 1,
    scale: 1,
    transition: standard,
  },
};

export const stagger = (delay = 0.08, child = 0): Variants => ({
  hidden: {},
  show: {
    transition: {
      staggerChildren: delay,
      delayChildren: child,
    },
  },
});

export const inView = {
  initial: "hidden" as const,
  whileInView: "show" as const,
  viewport: { once: true, amount: 0.1 },
};
