"use client";

import { motion, useReducedMotion } from "motion/react";
import { Quote } from "lucide-react";

interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  organization: string;
  association: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "Consistent stone quality and punctual site coordination helped us finish high-traffic lobby surfaces ahead of schedule without compromising architectural standards.",
    name: "Raghavendra Rao",
    role: "Project Procurement Lead",
    organization: "Hotel Marriott – Tank Bund, Hyderabad",
    association: "ST7 Granites & Elior Natural Stones",
  },
  {
    quote:
      "From material selection to final delivery across our resort walkways and suites, the granite supply brought durability and cohesive visual polish.",
    name: "Karthik Reddy",
    role: "Operations Director",
    organization: "KBR Resorts – Pocharam, Hyderabad",
    association: "Natural Stones & Infrastructure",
  },
  {
    quote:
      "Working with ST7 Granites streamlined our multi-site stone sourcing, cutting procurement delays and keeping structural specifications consistent across phases.",
    name: "Srinivasulu Naidu",
    role: "Head of Construction",
    organization: "Bhavya Constructions",
    association: "Project Association",
  },
  {
    quote:
      "ST7 Capital's strategic backing and hospitality technology guidance accelerated our accommodation rollout and sharpened our operational unit economics.",
    name: "Anirudh Sharma",
    role: "Co-Founder",
    organization: "Malon Stays Hospitality Limited",
    association: "ST7 Capital Investment",
  },
  {
    quote:
      "Our strategic association with ST7 Group expanded our commercial project pipeline across hospitality and infrastructure while strengthening export readiness.",
    name: "Pradeep Varma",
    role: "Managing Partner",
    organization: "Elior Natural Stones",
    association: "Strategic Business Association",
  },
  {
    quote:
      "Collaborating within the ST7 ecosystem helped transform our gamified packaged water concept into a sharper, market-ready consumer venture.",
    name: "Nikhil Deshmukh",
    role: "Founder",
    organization: "Ply Aqua",
    association: "Venture Ecosystem",
  },
  {
    quote:
      "Combining ST7 Cyber Solutions' security assessments with our engineering delivery allowed our enterprise applications to pass client audits cleanly on the first review.",
    name: "Meghana Iyer",
    role: "Engineering Lead",
    organization: "Triviq Tech",
    association: "Technology Ecosystem Association",
  },
  {
    quote:
      "The mentorship, planning frameworks, and strategic introductions from ST7 Startup Support gave our healthcare initiative a clear path to enterprise partnerships.",
    name: "Dr. Harsha Vardhan",
    role: "Founder",
    organization: "Pharmocia",
    association: "Startup Ecosystem Association",
  },
];

export default function Testimonials() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="testimonials"
      className="scroll-mt-24 sm:scroll-mt-28 bg-off-white text-dark-text py-20 sm:py-28 border-t border-dark-text/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        {/* Heading */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0.35, y: 20 }}
          whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.05 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl space-y-3"
        >
          <p className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-navy-blue">
            Testimonials
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[42px] leading-[1.15] tracking-tight text-deep-navy text-balance">
            Voices from Our Projects, Investments &amp; Associations
          </h2>
        </motion.div>

        {/* 8 Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {TESTIMONIALS.map((item, idx) => (
            <motion.article
              key={item.organization}
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0.35, y: 18 }
              }
              whileInView={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
              }
              viewport={{ once: false, amount: 0.05 }}
              transition={{
                duration: 0.45,
                delay: prefersReducedMotion ? 0 : (idx % 4) * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="rounded-2xl bg-pure-white border border-dark-text/10 p-6 flex flex-col justify-between gap-6 shadow-sm hover:border-navy-blue/35 transition-colors duration-200"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <Quote
                    aria-hidden="true"
                    className="h-5 w-5 text-navy-blue/70 shrink-0"
                  />
                  <span className="text-[11px] font-semibold text-navy-blue/70 tabular-nums">
                    0{idx + 1}
                  </span>
                </div>

                <p className="text-sm text-dark-text/85 leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-dark-text/10 space-y-1">
                <p className="font-display font-bold text-sm text-deep-navy">
                  {item.name}
                </p>
                <p className="text-xs font-medium text-dark-text/75">
                  {item.role} · {item.organization}
                </p>
                <p className="text-[11px] font-semibold text-navy-blue">
                  {item.association}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
