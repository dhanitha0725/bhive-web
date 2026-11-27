"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export function ServiceReveal({ children, className }: { children: ReactNode; className: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      className={className}
      initial={false}
      whileInView={reduceMotion ? undefined : { opacity: [0.7, 1], y: [12, 0] }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.article>
  );
}
