"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

export function ServiceReveal({ children, className }: { children: ReactNode; className: string }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });
  const reducedMotion = useReducedMotion();
  const [waiting, setWaiting] = useState(false);

  useEffect(() => {
    if (!reducedMotion && ref.current && ref.current.getBoundingClientRect().top > window.innerHeight) {
      setWaiting(true);
    }
  }, [reducedMotion]);

  return (
    <motion.article
      ref={ref}
      className={className}
      initial={false}
      animate={!reducedMotion && waiting && !inView ? { opacity: 0, y: 28 } : { opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.article>
  );
}
