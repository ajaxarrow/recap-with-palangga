"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";

type Props = {
  children: ReactNode;
  root: RefObject<HTMLElement | null>;
  delay?: number;
  className?: string;
};

// Fades a line in once it scrolls into view. A timer shows it anyway, so text
// can never stay hidden if the scroll observer does not fire.
export default function Reveal({ children, root, delay = 0, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { root, once: true, amount: 0.15 });
  const reduce = useReducedMotion();
  const [timedOut, setTimedOut] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setTimedOut(true), 7000 + delay * 1000);
    return () => window.clearTimeout(timer);
  }, [delay]);

  const show = reduce || inView || timedOut;

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 12 }}
      animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
      transition={reduce ? { duration: 0 } : { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
