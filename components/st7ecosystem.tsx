"use client";

import Image, { StaticImageData } from "next/image";
import { motion, useReducedMotion } from "motion/react";

import campusImg from "@/src/assets/images/about_st7_campus_1797426888926.jpg";
import cyberVaptImg from "@/src/assets/images/cyber_solutions_vapt_1797429726447.jpg";
import cyfoPlatformImg from "@/src/assets/images/cyfo_antihack_platform_1797429726300.jpg";
import capitalVentureImg from "@/src/assets/images/st7_capital_venture_1797429726469.jpg";
import startupSupportImg from "@/src/assets/images/st7_startup_support_1797429726489.jpg";
import cyberEduImg from "@/src/assets/images/sector_cyber_education_1797425556882.jpg";
import naturalStonesImg from "@/src/assets/images/sector_natural_stones_1797425554821.jpg";
import globalNetworkingImg from "@/src/assets/images/sector_global_networking_1797425558304.jpg";

interface EcosystemDivision {
  title: string;
  description: string;
  image: StaticImageData;
  alt: string;
}

const ECOSYSTEM_DIVISIONS: EcosystemDivision[] = [
  {
    title: "ST7 GROUP",
    description:
      "Parent business ecosystem uniting technology, strategic capital, and multi-sector ventures.",
    image: campusImg,
    alt: "ST7 GROUP corporate headquarters",
  },
  {
    title: "ST7 Cyber Solutions",
    description:
      "Enterprise cybersecurity division delivering VAPT, audits, and resilient defense.",
    image: cyberVaptImg,
    alt: "ST7 Cyber Solutions engineering operations",
  },
  {
    title: "CYFO ANTI-HACK",
    description:
      "Accessible digital cybersecurity platform featuring threat scanners and victim support.",
    image: cyfoPlatformImg,
    alt: "CYFO ANTI-HACK digital platform interface",
  },
  {
    title: "ST7 CAPITAL",
    description:
      "Strategic investment and business development arm powering high-potential enterprises.",
    image: capitalVentureImg,
    alt: "ST7 CAPITAL venture investment leadership",
  },
  {
    title: "ST7 STARTUP SUPPORT",
    description:
      "Dedicated startup development initiative offering planning, infrastructure, and mentorship.",
    image: startupSupportImg,
    alt: "ST7 STARTUP SUPPORT collaborative founder studio",
  },
  {
    title: "CYFO EDU",
    description:
      "Cybersecurity education initiative equipping students with practical security capabilities.",
    image: cyberEduImg,
    alt: "CYFO EDU cybersecurity training auditorium",
  },
  {
    title: "ST7 GRANITES",
    description:
      "Granite and natural stone business association supporting infrastructure and supply.",
    image: naturalStonesImg,
    alt: "ST7 GRANITES natural stone and infrastructure operations",
  },
  {
    title: "ST7 GLOBAL X",
    description:
      "Global networking and business initiative connecting founders and partners worldwide.",
    image: globalNetworkingImg,
    alt: "ST7 GLOBAL X international business district",
  },
];

export default function ST7Ecosystem() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="business-ecosystem"
      className="scroll-mt-24 sm:scroll-mt-28 bg-off-white text-dark-text py-20 sm:py-28 border-t border-dark-text/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        {/* Section Heading */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0.35, y: 20 }}
          whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.05 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl space-y-3"
        >
          <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-widest uppercase text-navy-blue tabular-nums">
            <span>08</span>
            <span aria-hidden="true" className="text-dark-text/30">
              |
            </span>
            <span>Our Business Ecosystem</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[42px] leading-[1.15] tracking-tight text-deep-navy text-balance">
            Divisions Working Together Across High-Impact Industries
          </h2>
        </motion.div>

        {/* 8 Division Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ECOSYSTEM_DIVISIONS.map((division, idx) => (
            <motion.article
              key={division.title}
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
              className="group rounded-2xl bg-pure-white border border-dark-text/10 overflow-hidden flex flex-col hover:border-navy-blue/40 transition-colors duration-200 shadow-sm"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-deep-navy">
                <Image
                  src={division.image}
                  alt={division.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  referrerPolicy="no-referrer"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5 sm:p-6 space-y-2 flex-1 flex flex-col justify-start">
                <h3 className="font-display font-bold text-lg text-deep-navy leading-snug">
                  {division.title}
                </h3>
                <p className="text-sm text-dark-text/75 leading-relaxed">
                  {division.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
