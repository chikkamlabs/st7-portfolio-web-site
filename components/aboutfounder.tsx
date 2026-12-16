"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

const LEADERSHIP_PILLARS = [
  "Advancing practical technology and applied cybersecurity innovation.",
  "Expanding high-value commercial networks and strategic alliances.",
  "Backing early-stage startups with structured mentorship and capital.",
  "Cultivating resilient organizational leadership and entrepreneurship.",
  "Architecting scalable business opportunities across growth sectors.",
];

export default function AboutFounder() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = {
    initial: prefersReducedMotion ? { opacity: 1 } : { opacity: 0.35, y: 20 },
    whileInView: prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 },
    viewport: { once: false, amount: 0.05 },
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as const },
  };

  return (
    <section
      id="about-founder"
      className="scroll-mt-24 sm:scroll-mt-28 bg-off-white text-dark-text py-20 sm:py-28 border-t border-dark-text/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Image + Founder Title Lockup */}
          <motion.div
            {...fadeUp}
            className="lg:col-span-5 rounded-2xl bg-deep-navy text-pure-white p-8 sm:p-10 flex flex-col items-center justify-center text-center gap-8 border border-deep-navy"
          >
            <div className="relative h-44 w-44 sm:h-52 sm:w-52 rounded-full overflow-hidden bg-pure-white p-2 ring-4 ring-electric-lime/30 shadow-xl">
              <Image
                src="/surya-teja.png"
                alt="Surya Teja Kadam — ST7 Group of Companies"
                width={208}
                height={208}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover rounded-full"
              />
            </div>

            <div className="space-y-3 max-w-sm">
              <p className="font-display font-bold text-xl sm:text-2xl tracking-tight text-pure-white leading-snug">
                SURYA TEJA KADAM
              </p>
              <div className="w-12 h-[2px] bg-electric-lime mx-auto" aria-hidden="true" />
              <p className="text-sm sm:text-base font-medium text-electric-lime leading-relaxed">
                Founder &amp; Chief Executive Officer – ST7 GROUP
              </p>
            </div>
          </motion.div>

          {/* Right Column: Narrative & Leadership Focus */}
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between gap-8 py-2"
          >
            <div className="space-y-5">
              <div className="space-y-2.5">
                <p className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-navy-blue">
                  About Founder
                </p>
                <h2 className="font-display font-bold text-3xl sm:text-4xl leading-[1.15] tracking-tight text-deep-navy text-balance">
                  Leadership Rooted in Resilience and Cross-Sector Execution
                </h2>
              </div>

              <div className="space-y-4 text-base text-dark-text/85 leading-relaxed">
                <p>
                  Surya Teja Kadam founded ST7 GROUP in 2020 with an initial
                  borrowed capital of{" "}
                  <span className="font-semibold text-deep-navy tabular-nums">
                    ₹50,000
                  </span>
                  , driven by the goal of building a unified, multi-domain
                  enterprise ecosystem anchored in technology and cybersecurity.
                </p>
                <p>
                  Through disciplined execution and strategic partnerships, he
                  has guided the organization from a focused startup into a
                  diversified business group with active operations and industry
                  collaborations across India.
                </p>
              </div>
            </div>

            {/* Leadership Focus */}
            <div className="rounded-2xl bg-pure-white border border-dark-text/10 p-6 sm:p-8 space-y-5">
              <h3 className="font-display text-xs sm:text-sm font-semibold tracking-widest uppercase text-navy-blue border-b border-dark-text/10 pb-3">
                Leadership Focus
              </h3>

              <ul className="space-y-3">
                {LEADERSHIP_PILLARS.map((pillar, idx) => (
                  <li
                    key={pillar}
                    className="flex items-start gap-3.5 text-sm sm:text-base text-dark-text/90 leading-relaxed"
                  >
                    <span className="font-display font-bold text-xs sm:text-sm text-deep-navy bg-soft-lime/70 px-2 py-0.5 rounded tabular-nums shrink-0 mt-0.5">
                      0{idx + 1}
                    </span>
                    <span>{pillar}</span>
                  </li>
                ))}
              </ul>

              <p className="pt-4 border-t border-dark-text/10 text-sm sm:text-base font-medium text-deep-navy leading-relaxed">
                His vision is to create a globally connected ecosystem where
                technology, entrepreneurship, and strategic investment generate
                enduring real-world value.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
