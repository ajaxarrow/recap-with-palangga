"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";

type Props = {
  children: ReactNode;
  root: RefObject<HTMLElement | null>;
  delay?: number;
  duration?: number;
  /** keeps it hidden for now, for example while the letter is still typing */
  hold?: boolean;
  className?: string;
};

// Fades a line in once it scrolls into view. A timer shows it anyway, so text
// can never stay hidden if the scroll observer does not fire.
export default function Reveal({ children, root, delay = 0, duration = 1.6, hold = false, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { root, once: true, amount: 0.15 });
  const reduce = useReducedMotion();
  const [timedOut, setTimedOut] = useState(false);

  useEffect(() => {
    if (hold) return;
    const timer = window.setTimeout(() => setTimedOut(true), 9000 + delay * 1000);
    return () => window.clearTimeout(timer);
  }, [delay, hold]);

  const show = reduce || (!hold && (inView || timedOut));

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 14 }}
      animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
      transition={reduce ? { duration: 0 } : { duration, delay: show ? delay : 0, ease: [0.22, 0.7, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
