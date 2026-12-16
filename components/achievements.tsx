"use client";

import { motion, useReducedMotion } from "motion/react";
import { Award, ShieldCheck } from "lucide-react";

const METRICS = [
  {
    value: "82nd",
    label: "Global rank among 970+ active companies tracked by Tracxn",
  },
  {
    value: "85+",
    label: "Projects successfully delivered across business verticals",
  },
  {
    value: "50+",
    label: "Dedicated employees and domain specialists",
  },
  {
    value: "4",
    label: "Operational offices established across India",
  },
  {
    value: "₹10+ Cr",
    label: "Cumulative revenue turnover milestone achieved",
  },
  {
    value: "35+",
    label: "Specialized technology solutions deployed",
  },
  {
    value: "10+",
    label: "National and regional awards and recognitions",
  },
  {
    value: "10",
    label: "Ventures backed under ST7 Startup Support",
  },
  {
    value: "₹37L+",
    label: "Capital and support invested into emerging startups",
  },
  {
    value: "8+",
    label: "Startups actively connected to the ST7 Ecosystem",
  },
  {
    value: "5,000+",
    label: "Students educated through CYFO EDU initiatives",
  },
  {
    value: "50+",
    label: "Cybercrime victim cases guided and supported",
  },
];

const AWARDS = [
  {
    title: "President’s Gold Medal",
    detail: "Conferred at the 7th Convocation of Parul University.",
  },
  {
    title: "Best-Performing Cybersecurity Startup",
    detail: "Recognized by Vadodara District Industries for operational excellence.",
  },
  {
    title: "Leading Cybersecurity Startup",
    detail: "Honored by Parul University for innovation in digital security.",
  },
  {
    title: "Top 10 VAPT Companies",
    detail: "Featured among Silicon India’s leading vulnerability assessment providers.",
  },
  {
    title: "Government Recognition & Initiatives",
    detail: "Associated with Gujarat Government and Government of India programs.",
  },
];

export default function Achievements() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = {
    initial: prefersReducedMotion ? { opacity: 1 } : { opacity: 0.35, y: 20 },
    whileInView: prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 },
    viewport: { once: false, amount: 0.05 },
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as const },
  };

  return (
    <section
      id="achievements-milestones"
      className="scroll-mt-24 sm:scroll-mt-28 bg-deep-navy text-pure-white py-20 sm:py-28 border-t border-pure-white/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 sm:space-y-16">
        {/* Section Header */}
        <motion.div {...fadeUp} className="max-w-3xl space-y-4">
          <p className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-electric-lime">
            Achievements &amp; Milestones
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[42px] leading-[1.15] tracking-tight text-pure-white text-balance">
            Measurable Progress Since 2020
          </h2>
          <p className="text-base sm:text-lg text-slate-grey leading-relaxed">
            Consistent execution across enterprise technology, cybersecurity,
            education, and venture support has shaped ST7 GROUP’s trajectory.
          </p>
        </motion.div>

        {/* Metrics Grid */}
        <motion.div
          {...fadeUp}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
        >
          {METRICS.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0.35, y: 16 }}
              whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.05 }}
              transition={{
                duration: 0.45,
                delay: prefersReducedMotion ? 0 : (index % 4) * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="rounded-xl bg-navy-blue/65 border border-pure-white/10 p-6 flex flex-col justify-between gap-3 hover:border-electric-lime/50 transition-colors duration-200"
            >
              <span className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-electric-lime tabular-nums">
                {metric.value}
              </span>
              <p className="text-sm text-off-white/85 leading-snug">
                {metric.label}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Awards & Recognition */}
        <motion.div
          {...fadeUp}
          className="rounded-2xl bg-navy-blue/50 border border-pure-white/10 p-6 sm:p-10 space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-pure-white/10">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-electric-lime text-deep-navy flex items-center justify-center shrink-0">
                <Award className="h-5 w-5" />
              </div>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-pure-white">
                Awards &amp; Recognition
              </h3>
            </div>
            <span className="text-xs font-medium text-slate-grey">
              Institutional &amp; Industry Honors
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {AWARDS.map((award, idx) => (
              <div
                key={award.title}
                className="rounded-xl bg-deep-navy/70 border border-pure-white/10 p-5 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-electric-lime tabular-nums">
                    0{idx + 1}
                  </span>
                </div>
                <h4 className="font-display font-semibold text-base text-pure-white">
                  {award.title}
                </h4>
                <p className="text-sm text-slate-grey leading-relaxed">
                  {award.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Verification Note */}
          <div className="pt-4 border-t border-pure-white/10 flex items-start gap-2.5 text-xs text-slate-grey leading-relaxed">
            <ShieldCheck className="h-4 w-4 text-electric-lime shrink-0 mt-0.5" />
            <p>
              Verification note: Rankings, financial milestones, and institutional
              recognitions are supported by official records and certificates for
              external publication.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
