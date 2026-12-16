"use client";

import Image, { StaticImageData } from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ShieldCheck } from "lucide-react";

import hotelMarriottImg from "@/src/assets/images/portfolio_hotel_marriott_1797430606932.jpg";
import malonStaysImg from "@/src/assets/images/portfolio_malon_stays_1797430606992.jpg";
import plyAquaImg from "@/src/assets/images/portfolio_ply_aqua_1797430605513.jpg";
import pharmociaLabImg from "@/src/assets/images/portfolio_pharmocia_lab_1797430607631.jpg";
import triviqTechImg from "@/src/assets/images/portfolio_triviq_tech_1797430608332.jpg";
import hospitalityImg from "@/src/assets/images/sector_hospitality_1797425557421.jpg";
import naturalStonesImg from "@/src/assets/images/sector_natural_stones_1797425554821.jpg";
import cyberVaptImg from "@/src/assets/images/cyber_solutions_vapt_1797429726447.jpg";
import startupSupportImg from "@/src/assets/images/st7_startup_support_1797429726489.jpg";
import cyberEduImg from "@/src/assets/images/sector_cyber_education_1797425556882.jpg";
import globalNetworkingImg from "@/src/assets/images/sector_global_networking_1797425558304.jpg";
import campusImg from "@/src/assets/images/about_st7_campus_1797426888926.jpg";
import ecosystemImg from "@/src/assets/images/about_st7_ecosystem_1797426872333.jpg";

interface MarqueePortfolioItem {
  name: string;
  image: StaticImageData;
  alt: string;
}

const MARQUEE_ITEMS: MarqueePortfolioItem[] = [
  {
    name: "Hotel Marriott – Tank Bund, Hyderabad",
    image: hotelMarriottImg,
    alt: "Hotel Marriott luxury stone lobby interior",
  },
  {
    name: "KBR Resorts – Pocharam, Hyderabad",
    image: hospitalityImg,
    alt: "KBR Resorts hospitality courtyard",
  },
  {
    name: "Bhavya Constructions",
    image: campusImg,
    alt: "Bhavya Constructions architectural stone infrastructure",
  },
  {
    name: "Malon Stays Hospitality Limited",
    image: malonStaysImg,
    alt: "Malon Stays Hospitality co-living lounge",
  },
  {
    name: "Elior Natural Stones",
    image: naturalStonesImg,
    alt: "Elior Natural Stones granite and export infrastructure",
  },
  {
    name: "Tijum",
    image: ecosystemImg,
    alt: "Tijum PG booking application startup proposal",
  },
  {
    name: "Pharmocia",
    image: pharmociaLabImg,
    alt: "Pharmocia healthcare and startup ecosystem lab",
  },
  {
    name: "Ply Aqua",
    image: plyAquaImg,
    alt: "Ply Aqua premium packaged drinking water bottle",
  },
  {
    name: "Triviq Tech",
    image: triviqTechImg,
    alt: "Triviq Tech software engineering studio",
  },
  {
    name: "Next Infinite Technologies",
    image: cyberVaptImg,
    alt: "Next Infinite Technologies cybersecurity and engineering",
  },
  {
    name: "Chikkam Labs",
    image: startupSupportImg,
    alt: "Chikkam Labs startup collaboration studio",
  },
  {
    name: "ST7 Global X",
    image: globalNetworkingImg,
    alt: "ST7 Global X international business hub",
  },
  {
    name: "CYFO Edu",
    image: cyberEduImg,
    alt: "CYFO Edu cybersecurity education auditorium",
  },
];

const TECH_ITEMS = [
  "Enterprise cybersecurity engagements",
  "Vulnerability Assessment and Penetration Testing",
  "Web and mobile application development",
  "Technology infrastructure and digital solutions",
  "Security assessments and remediation engagements",
];

const GRANITE_PROJECTS = [
  { name: "Hotel Marriott – Tank Bund, Hyderabad", status: "Completed Project" },
  { name: "KBR Resorts – Pocharam, Hyderabad", status: "Completed Project" },
  { name: "Bhavya Constructions", status: "Project Association" },
];

const VENTURE_PORTFOLIO = [
  {
    name: "MALON STAYS HOSPITALITY LIMITED",
    status: "Investment",
    description:
      "An investment by ST7 CAPITAL in the hospitality and PG accommodation technology space.",
  },
  {
    name: "ELIOR NATURAL STONES",
    status: "Strategic Association",
    description:
      "A strategic business association in the natural stones, granite and export sector.",
  },
  {
    name: "TIJUM",
    status: "Startup Proposal",
    description:
      "A PG booking application startup proposal involving technology and business development support.",
  },
  {
    name: "PHARMOCIA",
    status: "Startup Ecosystem Association",
    description: "A startup ecosystem association.",
  },
  {
    name: "PLY AQUA",
    status: "Venture",
    description:
      "A premium packaged drinking water venture incorporating gamification concepts.",
  },
  {
    name: "TRIVIQ TECH",
    status: "Technology Ecosystem Association",
    description: "A technology ecosystem association.",
  },
  {
    name: "NEXT INFINITE TECHNOLOGIES",
    status: "Startup Ecosystem Association",
    description: "A startup ecosystem association.",
  },
  {
    name: "CHIKKAM LABS",
    status: "Startup Ecosystem Association",
    description: "A startup ecosystem association.",
  },
];

const OTHER_INITIATIVES = [
  {
    name: "ST7 GLOBAL X",
    description: "Global business and networking initiative.",
  },
  {
    name: "ST7 STARTUP SUPPORT",
    description: "Startup development initiative.",
  },
  {
    name: "CYFO EDU",
    description: "Cybersecurity education initiative.",
  },
  {
    name: "ST7 CAPITAL",
    description: "Investment and business development division.",
  },
];

export default function Projects() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = {
    initial: prefersReducedMotion ? { opacity: 1 } : { opacity: 0.35, y: 20 },
    whileInView: prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 },
    viewport: { once: false, amount: 0.05 },
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as const },
  };

  return (
    <section
      id="projects-portfolio"
      className="scroll-mt-24 sm:scroll-mt-28 bg-deep-navy text-pure-white py-20 sm:py-28 border-t border-pure-white/10 overflow-hidden"
    >
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <motion.div {...fadeUp} className="max-w-3xl space-y-4">
          <p className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-electric-lime">
            Projects &amp; Business Portfolio
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[42px] leading-[1.15] tracking-tight text-pure-white text-balance">
            Projects, Investments &amp; Strategic Associations
          </h2>
          <p className="text-base sm:text-lg text-slate-grey leading-relaxed">
            ST7 GROUP has developed projects, business associations and startup
            ecosystem initiatives across technology, cybersecurity, natural
            stones, hospitality and emerging business ventures.
          </p>
        </motion.div>
      </div>

      {/* Horizontal Left-to-Right Auto-Scrolling Showcase */}
      <div className="my-12 sm:my-16 relative w-full overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-deep-navy to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-deep-navy to-transparent z-10"
        />

        {prefersReducedMotion ? (
          <div className="flex gap-5 overflow-x-auto px-6 pb-2">
            {MARQUEE_ITEMS.map((item) => (
              <div
                key={item.name}
                className="w-64 sm:w-72 shrink-0 rounded-xl bg-navy-blue/65 border border-pure-white/10 overflow-hidden"
              >
                <div className="relative aspect-[4/3] w-full bg-navy-blue">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="288px"
                    referrerPolicy="no-referrer"
                    className="object-cover object-center"
                  />
                </div>
                <p className="px-4 py-3 font-display font-semibold text-sm text-pure-white truncate">
                  {item.name}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <motion.div
            className="flex w-max gap-5"
            animate={{ x: ["-50%", "0%"] }}
            transition={{
              repeat: Infinity,
              repeatType: "loop",
              duration: 45,
              ease: "linear",
            }}
          >
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <div
                key={`${item.name}-${idx}`}
                className="w-64 sm:w-72 shrink-0 rounded-xl bg-navy-blue/65 border border-pure-white/10 overflow-hidden hover:border-electric-lime/50 transition-colors duration-200"
              >
                <div className="relative aspect-[4/3] w-full bg-navy-blue overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="288px"
                    referrerPolicy="no-referrer"
                    className="object-cover object-center"
                  />
                </div>
                <p className="px-4 py-3 font-display font-semibold text-sm text-pure-white truncate">
                  {item.name}
                </p>
              </div>
            ))}
          </motion.div>
        )}
      </div>

      {/* Categorized Portfolio Details */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* A & B Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* A. Technology & Cybersecurity */}
          <motion.div
            {...fadeUp}
            className="lg:col-span-6 rounded-2xl bg-navy-blue/60 border border-pure-white/10 p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3 border-b border-pure-white/10 pb-3">
                <h3 className="font-display font-bold text-lg sm:text-xl text-pure-white">
                  A. Technology &amp; Cybersecurity
                </h3>
              </div>
              <ul className="space-y-2.5 text-sm sm:text-base text-off-white/85">
                {TECH_ITEMS.map((item, idx) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="text-xs font-bold text-electric-lime tabular-nums mt-1 shrink-0">
                      0{idx + 1}.
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="pt-4 border-t border-pure-white/10 text-sm font-semibold text-electric-lime tabular-nums">
              Project portfolio: 35+ technology projects
            </div>
          </motion.div>

          {/* B. ST7 Granites – In Association with Elior Natural Stones */}
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 rounded-2xl bg-navy-blue/60 border border-pure-white/10 p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div className="space-y-4">
              <div className="border-b border-pure-white/10 pb-3">
                <h3 className="font-display font-bold text-lg sm:text-xl text-pure-white">
                  B. ST7 GRANITES – In Association with Elior Natural Stones
                </h3>
              </div>
              <ul className="space-y-3">
                {GRANITE_PROJECTS.map((project) => (
                  <li
                    key={project.name}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-2 border-b border-pure-white/5 last:border-b-0"
                  >
                    <span className="text-sm sm:text-base font-medium text-pure-white">
                      {project.name}
                    </span>
                    <span className="text-xs font-medium text-electric-lime">
                      {project.status}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="pt-4 border-t border-pure-white/10 text-sm text-slate-grey leading-relaxed">
              These projects form part of the ST7 GRANITES business association
              with Elior Natural Stones.
            </p>
          </motion.div>
        </div>

        {/* C. Startup Investments & Business Associations */}
        <motion.div
          {...fadeUp}
          className="rounded-2xl bg-navy-blue/50 border border-pure-white/10 p-6 sm:p-8 space-y-6"
        >
          <div className="border-b border-pure-white/10 pb-4">
            <h3 className="font-display font-bold text-lg sm:text-xl text-pure-white">
              C. Startup Investments &amp; Business Associations
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {VENTURE_PORTFOLIO.map((venture) => (
              <div
                key={venture.name}
                className="rounded-xl bg-deep-navy/75 border border-pure-white/10 p-5 space-y-2.5 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <p className="text-[11px] font-semibold tracking-wider uppercase text-electric-lime">
                    {venture.status}
                  </p>
                  <h4 className="font-display font-bold text-sm sm:text-base text-pure-white leading-snug">
                    {venture.name}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-grey leading-relaxed">
                    {venture.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* D. Other ST7 Initiatives */}
        <motion.div
          {...fadeUp}
          className="rounded-2xl bg-navy-blue/50 border border-pure-white/10 p-6 sm:p-8 space-y-6"
        >
          <div className="border-b border-pure-white/10 pb-4">
            <h3 className="font-display font-bold text-lg sm:text-xl text-pure-white">
              D. Other ST7 Initiatives
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {OTHER_INITIATIVES.map((init) => (
              <div
                key={init.name}
                className="rounded-xl bg-deep-navy/75 border border-pure-white/10 p-5 space-y-1.5"
              >
                <h4 className="font-display font-bold text-sm sm:text-base text-electric-lime">
                  {init.name}
                </h4>
                <p className="text-xs sm:text-sm text-off-white/85 leading-relaxed">
                  {init.description}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-pure-white/10 flex items-start gap-2.5 text-xs text-slate-grey leading-relaxed">
            <ShieldCheck className="h-4 w-4 text-electric-lime shrink-0 mt-0.5" />
            <p>
              Portfolio classification note: The above portfolio includes
              completed projects, investments, proposals and strategic
              associations. Each is identified accurately according to its
              actual status.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
