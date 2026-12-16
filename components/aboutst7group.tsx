"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Building2, Calendar, Globe, MapPin, User } from "lucide-react";

import campusImg from "@/src/assets/images/about_st7_campus_1797426888926.jpg";
import ecosystemImg from "@/src/assets/images/about_st7_ecosystem_1797426872333.jpg";

const CORPORATE_FACTS = [
  { label: "Founded", value: "7 April 2020", icon: Calendar },
  { label: "Founder & CEO", value: "Surya Teja Kadam", icon: User },
  { label: "Headquarters", value: "Vadodara, Gujarat, India", icon: MapPin },
  { label: "Presence", value: "4 Offices Across India", icon: Building2 },
  { label: "Website", value: "www.st7group.com", icon: Globe, href: "https://www.st7group.com" },
];

const MISSION_POINTS = [
  "Engineer dependable technology and cybersecurity solutions for modern enterprises.",
  "Mentor and equip emerging startups and first-time founders for market readiness.",
  "Cultivate high-trust strategic partnerships across industries and regions.",
  "Deploy capital into high-conviction ventures with clear growth trajectories.",
  "Foster resilient, long-term commercial growth and opportunity creation.",
];

export default function AboutST7Group() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = {
    initial: prefersReducedMotion ? { opacity: 1 } : { opacity: 0.35, y: 20 },
    whileInView: prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 },
    viewport: { once: false, amount: 0.05 },
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as const },
  };

  return (
    <section
      id="about-st7-group"
      className="scroll-mt-24 sm:scroll-mt-28 bg-off-white text-dark-text py-20 sm:py-28 border-t border-dark-text/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
        {/* Top Row: Narrative + Corporate Images */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Narrative */}
          <motion.div {...fadeUp} className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <p className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-navy-blue">
                About ST7 Group
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[42px] leading-[1.15] tracking-tight text-deep-navy text-balance">
                A Multi-Domain Ecosystem Built on Purpose and Execution
              </h2>
            </div>

            <div className="w-16 h-[2px] bg-electric-lime" aria-hidden="true" />

            <div className="space-y-4 text-base text-dark-text/85 leading-relaxed">
              <p>
                Established in April 2020 with an initial borrowed capital of{" "}
                <span className="font-semibold text-deep-navy tabular-nums">₹50,000</span>,
                ST7 GROUP began with a focused conviction: build lasting commercial
                opportunities and strengthen businesses through disciplined execution.
              </p>
              <p>
                Today, the organization operates as an integrated ecosystem spanning
                enterprise technology, cybersecurity defense, venture development,
                and strategic capital—connecting four Indian offices, specialized teams,
                and a growing network of industry partners.
              </p>
            </div>

            {/* Key Corporate Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-dark-text/10">
              {CORPORATE_FACTS.map((fact) => {
                const Icon = fact.icon;
                return (
                  <div
                    key={fact.label}
                    className="flex items-start gap-3 py-1.5"
                  >
                    <div className="h-9 w-9 rounded-lg bg-deep-navy text-electric-lime flex items-center justify-center shrink-0">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-dark-text/60">
                        {fact.label}
                      </p>
                      {fact.href ? (
                        <a
                          href={fact.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-sm font-semibold text-deep-navy hover:text-navy-blue transition-colors truncate"
                        >
                          <span>{fact.value}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                        </a>
                      ) : (
                        <p className="text-sm font-semibold text-deep-navy truncate">
                          {fact.value}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Editorial Photography Grid */}
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5 items-stretch"
          >
            <div className="relative aspect-[4/3] sm:aspect-[3/4] rounded-2xl overflow-hidden border border-dark-text/10 bg-deep-navy shadow-sm">
              <Image
                src={campusImg}
                alt="ST7 Group contemporary corporate headquarters architecture"
                fill
                sizes="(max-width: 1024px) 100vw, 25vw"
                referrerPolicy="no-referrer"
                className="object-cover object-center transition-transform duration-700 hover:scale-105"
              />
            </div>

            <div className="relative aspect-[4/3] sm:aspect-[3/4] rounded-2xl overflow-hidden border border-dark-text/10 bg-deep-navy shadow-sm sm:mt-8">
              <Image
                src={ecosystemImg}
                alt="ST7 Group technology and cybersecurity leadership team collaboration"
                fill
                sizes="(max-width: 1024px) 100vw, 25vw"
                referrerPolicy="no-referrer"
                className="object-cover object-center transition-transform duration-700 hover:scale-105"
              />
            </div>
          </motion.div>
        </div>

        {/* Bottom Row: Vision & Mission */}
        <motion.div
          {...fadeUp}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch"
        >
          {/* Vision Card */}
          <div className="lg:col-span-5 rounded-2xl bg-deep-navy text-pure-white p-8 sm:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <p className="text-xs font-semibold tracking-widest uppercase text-electric-lime">
                Our Vision
              </p>
              <h3 className="font-display font-bold text-2xl sm:text-3xl leading-snug text-pure-white text-balance">
                To establish a globally respected business ecosystem that empowers
                innovation, technology, and entrepreneurship.
              </h3>
            </div>
            <div className="pt-6 border-t border-pure-white/15 flex items-center justify-between text-xs text-slate-grey">
              <span>Founded 2020</span>
              <span className="text-electric-lime font-semibold">Vadodara · India</span>
            </div>
          </div>

          {/* Mission Card */}
          <div className="lg:col-span-7 rounded-2xl bg-pure-white border border-dark-text/10 p-8 sm:p-10 space-y-6">
            <div className="flex items-center justify-between border-b border-dark-text/10 pb-4">
              <p className="text-xs font-semibold tracking-widest uppercase text-navy-blue">
                Our Mission
              </p>
              <span className="text-xs font-medium text-dark-text/60 tabular-nums">
                05 Strategic Pillars
              </span>
            </div>

            <ul className="space-y-4">
              {MISSION_POINTS.map((point, idx) => (
                <li
                  key={point}
                  className="flex items-start gap-4 text-sm sm:text-base text-dark-text/90 leading-relaxed"
                >
                  <span className="font-display font-bold text-sm text-deep-navy bg-soft-lime/70 px-2 py-0.5 rounded tabular-nums shrink-0 mt-0.5">
                    0{idx + 1}
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
