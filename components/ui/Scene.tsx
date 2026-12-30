"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";

// One full-screen scene. Moves focus to its heading ([data-scene-focus]) when it appears.
export default function Scene({ children, label }: { children: ReactNode; label: string }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const target = ref.current?.querySelector<HTMLElement>("[data-scene-focus]") ?? ref.current;
    target?.focus({ preventScroll: true });
  }, []);

  return (
    <motion.section
      ref={ref}
      aria-label={label}
      tabIndex={-1}
      className="absolute inset-0 z-10 flex flex-col gap-3 px-4 short:gap-1.5 pt-[calc(env(safe-area-inset-top)+4rem)] pb-[calc(env(safe-area-inset-bottom)+0.9rem)] short:pt-[calc(env(safe-area-inset-top)+3.5rem)] short:pb-[calc(env(safe-area-inset-bottom)+0.5rem)]"
      initial={reduce ? false : { opacity: 0, y: 26, rotate: 0.8 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      exit={reduce ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: -18, transition: { duration: 0.25 } }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.section>
  );
}
