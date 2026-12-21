"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Thin 1px rule between major homepage sections.
 * Uses the shared border token — warm gray in light mode,
 * subtle dark gray in dark mode — and draws in from the left once on scroll.
 */
export default function SectionDivider() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      aria-hidden
      className="h-px w-full origin-left bg-border"
      initial={
        reduceMotion ? { opacity: 1 } : { opacity: 0, scaleX: 0.35 }
      }
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: reduceMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}
