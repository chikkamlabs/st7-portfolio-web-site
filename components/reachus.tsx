"use client";

import { motion, useReducedMotion } from "motion/react";
import { AtSign, Clock, Mail, Phone } from "lucide-react";
import ReachOutForm from "@/components/reachoutform";

const CONTACT_DETAILS = [
  {
    label: "Mobile",
    value: "7901000440",
    href: "tel:+917901000440",
    icon: Phone,
  },
  {
    label: "Email",
    value: "st7groupofcompanies@gmail.com",
    href: "mailto:st7groupofcompanies@gmail.com",
    icon: Mail,
  },
  {
    label: "Instagram",
    value: "st7group",
    href: "https://instagram.com/st7group",
    external: true,
    icon: AtSign,
  },
  {
    label: "Working Hours",
    value: "Monday to Saturday · 10 AM to 7 PM",
    icon: Clock,
  },
];

export default function ReachUs() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = {
    initial: prefersReducedMotion ? { opacity: 1 } : { opacity: 0.35, y: 20 },
    whileInView: prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 },
    viewport: { once: false, amount: 0.05 },
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as const },
  };

  return (
    <section
      id="contact-us"
      className="scroll-mt-24 sm:scroll-mt-28 bg-navy-blue text-pure-white py-20 sm:py-28 border-t border-pure-white/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Contact Information */}
          <motion.div {...fadeUp} className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <p className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-electric-lime">
                Reach Us
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl leading-[1.15] tracking-tight text-pure-white text-balance">
                Connect with ST7 Group of Companies
              </h2>
              <p className="text-base text-slate-grey leading-relaxed">
                Reach our team for enterprise cybersecurity engagements, startup
                collaboration, or strategic business inquiries.
              </p>
            </div>

            <div className="w-16 h-[2px] bg-electric-lime" aria-hidden="true" />

            <div className="space-y-4">
              {CONTACT_DETAILS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="rounded-xl bg-deep-navy/70 border border-pure-white/10 p-4 sm:p-5 flex items-start gap-4"
                  >
                    <div className="h-10 w-10 rounded-lg bg-electric-lime text-deep-navy flex items-center justify-center shrink-0">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 space-y-0.5">
                      <p className="text-xs font-medium text-slate-grey">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.external ? "_blank" : undefined}
                          rel={item.external ? "noopener noreferrer" : undefined}
                          className="text-sm sm:text-base font-semibold text-pure-white hover:text-electric-lime transition-colors break-all"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-sm sm:text-base font-semibold text-pure-white">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right: Reach Out Form */}
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <ReachOutForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
