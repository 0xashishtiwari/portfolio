"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Thin 1px rule between major homepage sections.
 * Uses the shared border token — warm gray in light mode,
 * subtle dark gray in dark mode — and fades in once on scroll.
 */
export default function SectionDivider() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      aria-hidden
      className="h-px w-full bg-border"
      initial={{ opacity: reduceMotion ? 1 : 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: reduceMotion ? 0 : 0.4, ease: "easeOut" }}
    />
  );
}
