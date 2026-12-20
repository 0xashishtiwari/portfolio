"use client";

import { AnimatePresence, motion, useInView, Variants, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { MOTION } from "@/lib/motion";

interface BlurFadeProps {
  children: React.ReactNode;
  className?: string;
  variant?: {
    hidden: { y: number };
    visible: { y: number };
  };
  duration?: number;
  delay?: number;
  yOffset?: number;
  inView?: boolean;
  inViewMargin?: string;
  blur?: string;
}
const BlurFade = ({
  children,
  className,
  variant,
  duration = MOTION.duration.slow,
  delay = 0,
  yOffset = 8,
  inView = false,
  inViewMargin = "-40px",
  blur = "4px",
}: BlurFadeProps) => {
  const ref = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const inViewResult = useInView(ref, {
    once: true,
    ...(inViewMargin ? { margin: inViewMargin as any } : {}),
  });
  const isInView = !inView || inViewResult;

  // Respect reduced motion — no translate/blur, only opacity
  const defaultVariants: Variants = shouldReduceMotion
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1 },
      }
    : {
        hidden: { y: yOffset, opacity: 0, filter: `blur(${blur})` },
        visible: { y: 0, opacity: 1, filter: `blur(0px)` },
      };
  const combinedVariants = variant || defaultVariants;
  return (
    <AnimatePresence>
      <motion.div
        ref={ref}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        exit="hidden"
        variants={combinedVariants}
        transition={{
          delay: shouldReduceMotion ? 0 : 0.04 + delay,
          duration: shouldReduceMotion ? MOTION.duration.fast : duration,
          ease: "easeOut",
        }}
        className={className}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

export default BlurFade;
