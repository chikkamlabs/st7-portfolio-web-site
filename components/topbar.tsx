"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const QUOTES = [
  "Innovation is the bridge between today's vision and tomorrow's enterprise.",
  "Strong partnerships turn bold ambitions into enduring global impact.",
  "Excellence in execution builds trust across every sector we serve.",
  "Empowering businesses through technology, capital, and resilient infrastructure.",
  "Collaborate with purpose, build with integrity, and grow without boundaries.",
];

export default function Topbar() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % QUOTES.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="fixed top-0 left-0 right-0 z-50 h-9 bg-deep-navy text-pure-white border-b border-pure-white/10 flex items-center justify-center px-4 overflow-hidden"
      aria-label="Inspirational quotes"
    >
      <div className="w-full max-w-7xl mx-auto flex items-center justify-center">
        <AnimatePresence initial={false} mode="wait">
          <motion.p
            key={index}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 10 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, y: 0 }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -10 }
            }
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs sm:text-[13px] font-medium tracking-wide text-off-white/95 text-center truncate"
          >
            <span className="text-electric-lime mr-1.5 font-semibold" aria-hidden="true">
              &ldquo;
            </span>
            {QUOTES[index]}
            <span className="text-electric-lime ml-1.5 font-semibold" aria-hidden="true">
              &rdquo;
            </span>
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
