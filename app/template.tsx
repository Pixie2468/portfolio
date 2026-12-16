"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { TRANSITION_FAST } from "@/lib/motion";

export default function Template({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0.94, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={TRANSITION_FAST}
    >
      {children}
    </motion.div>
  );
}
