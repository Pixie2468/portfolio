"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

export function ReadingRule() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 34,
    restDelta: 0.001,
  });

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: "left center" }}
      className="fixed top-0 right-0 left-0 z-50 h-0.5 bg-accent"
    />
  );
}
